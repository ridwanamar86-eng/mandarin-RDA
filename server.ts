import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const CACHE_DIR = path.resolve(process.cwd(), '.tts-cache');
const memoryCache = new Map<string, string>();
const MAX_MEMORY_ENTRIES = 250;
const inFlightRequests = new Map<string, Promise<TtsResult>>();

// Free-tier guard: gemini-3.8-flash-lite-tts allows 3 requests per minute.
const FREE_TIER_RPM = 3;
const WINDOW_MS = 62_000;
const requestTimestamps: number[] = [];
let cooldownUntil = 0;

interface TtsResult {
  audioBase64: string | null;
  mimeType?: string;
  cached?: boolean;
  quotaCooldownSeconds?: number;
  error?: string;
}

function ensureCacheDir() {
  try {
    if (!fs.existsSync(CACHE_DIR)) {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
    }
  } catch {
    // ignore read-only filesystem
  }
}

function getCacheKey(text: string): string {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 24);
}

function readCachedAudio(text: string): string | null {
  const key = getCacheKey(text);
  const mem = memoryCache.get(key);
  if (mem) return mem;

  try {
    const filePath = path.join(CACHE_DIR, `${key}.wav.b64`);
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      if (data) {
        setMemoryCache(key, data);
        return data;
      }
    }
  } catch {
    // ignore disk read errors
  }
  return null;
}

function setMemoryCache(key: string, value: string) {
  if (memoryCache.size >= MAX_MEMORY_ENTRIES) {
    const firstKey = memoryCache.keys().next().value;
    if (firstKey !== undefined) {
      memoryCache.delete(firstKey);
    }
  }
  memoryCache.set(key, value);
}

function writeCachedAudio(text: string, base64Data: string) {
  const key = getCacheKey(text);
  setMemoryCache(key, base64Data);
  try {
    ensureCacheDir();
    const filePath = path.join(CACHE_DIR, `${key}.wav.b64`);
    fs.writeFileSync(filePath, base64Data, 'utf8');
  } catch {
    // ignore disk write errors
  }
}

function getCooldownSecondsRemaining(): number {
  const now = Date.now();
  if (cooldownUntil > now) {
    return Math.ceil((cooldownUntil - now) / 1000);
  }
  while (requestTimestamps.length > 0 && now - requestTimestamps[0] >= WINDOW_MS) {
    requestTimestamps.shift();
  }
  if (requestTimestamps.length >= FREE_TIER_RPM) {
    const oldest = requestTimestamps[0];
    return Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
  }
  return 0;
}

function parseRetryDelaySeconds(message: string): number {
  const match = message.match(/retryDelay["']?\s*:\s*["']?(\d+)s/i) || message.match(/retry in (\d+(?:\.\d+)?)s/i);
  if (match && match[1]) {
    return Math.max(5, Math.ceil(Number(match[1])));
  }
  return 60;
}

async function generateTtsAudio(text: string): Promise<TtsResult> {
  const cached = readCachedAudio(text);
  if (cached) {
    return { audioBase64: cached, mimeType: 'audio/wav', cached: true };
  }

  const existing = inFlightRequests.get(text);
  if (existing) {
    return existing;
  }

  const promise = (async (): Promise<TtsResult> => {
    const waitSeconds = getCooldownSecondsRemaining();
    if (waitSeconds > 0) {
      return { audioBase64: null, quotaCooldownSeconds: waitSeconds };
    }

    if (!process.env.GEMINI_API_KEY) {
      return { audioBase64: null, error: 'Kunci API belum dikonfigurasi.' };
    }

    requestTimestamps.push(Date.now());

    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style:
                    'Speak naturally, warmly, and clearly in standard Mandarin Chinese (Putonghua) for a language student.',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        return { audioBase64: null, error: 'Model audio tidak mengembalikan data suara.' };
      }

      writeCachedAudio(text, base64Audio);
      return { audioBase64: base64Audio, mimeType: 'audio/wav', cached: false };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        const retrySecs = parseRetryDelaySeconds(message);
        cooldownUntil = Date.now() + retrySecs * 1000;
        return { audioBase64: null, quotaCooldownSeconds: retrySecs };
      }
      return { audioBase64: null, error: 'Gagal memproses audio Mandarin.' };
    }
  })();

  inFlightRequests.set(text, promise);
  try {
    return await promise;
  } finally {
    inFlightRequests.delete(text);
  }
}

async function startServer() {
  ensureCacheDir();
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';

    if (!rawText || rawText.length > 200) {
      res.status(400).json({ error: 'Teks Mandarin tidak valid atau terlalu panjang.' });
      return;
    }

    const result = await generateTtsAudio(rawText);
    res.status(200).json(result);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
