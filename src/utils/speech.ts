export type SpeechRate = 'normal' | 'slow';

let sharedAudioCtx: AudioContext | null = null;
let currentSource: AudioBufferSourceNode | null = null;
const decodedAudioCache = new Map<string, AudioBuffer>();
let activeRequestId = 0;

// Pre-warm browser voices list so getVoices() is populated
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    window.speechSynthesis.getVoices();
  });
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

function stopCurrentAudio(): boolean {
  let cancelledSpeech = false;
  if (currentSource) {
    try {
      currentSource.onended = null;
      currentSource.stop();
      currentSource.disconnect();
    } catch {
      // ignore already stopped source
    }
    currentSource = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        cancelledSpeech = true;
      }
    } catch {
      // ignore
    }
  }
  return cancelledSpeech;
}

function findChineseVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ||
    voices.find((v) => v.lang.toLowerCase() === 'zh_cn') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('cmn')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh'))
  );
}

function speakWithBrowserTts(
  text: string,
  rateMode: SpeechRate,
  wasCancelled: boolean,
  requireExplicitVoice: boolean,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  const zhVoice = findChineseVoice();
  if (requireExplicitVoice && !zhVoice) {
    return false;
  }

  const triggerSpeak = () => {
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      if (zhVoice) {
        utterance.voice = zhVoice;
      }
      utterance.rate = rateMode === 'slow' ? 0.65 : 0.92;
      utterance.onstart = () => onStart?.();
      utterance.onend = () => onEnd?.();
      utterance.onerror = () => onEnd?.();
      window.speechSynthesis.speak(utterance);
      onStart?.();
    } catch {
      onEnd?.();
    }
  };

  // Avoid Chromium bug where cancel() synchronously followed by speak() drops the utterance
  if (wasCancelled) {
    window.setTimeout(triggerSpeak, 60);
  } else {
    triggerSpeak();
  }
  return true;
}

function formatCooldownMessage(seconds: number): string {
  if (seconds > 300) {
    return 'Kuota audio server gratis untuk hari ini telah habis. Silakan gunakan panduan Pinyin atau peramban dengan dukungan suara Mandarin.';
  }
  return `Batas audio server gratis tercapai (3 audio baru/menit). Silakan coba lagi dalam ${seconds} detik.`;
}

export async function playMandarinAudio(
  text: string,
  rateMode: SpeechRate = 'normal',
  onStart?: () => void,
  onEnd?: () => void
): Promise<{ ok: boolean; error?: string }> {
  const cleanText = text.trim();
  if (!cleanText) {
    onEnd?.();
    return { ok: false, error: 'Teks kosong.' };
  }

  const requestId = ++activeRequestId;
  const wasCancelled = stopCurrentAudio();

  // 1. If device/browser already has a Mandarin voice, use it immediately (0ms latency, unlimited)
  if (findChineseVoice()) {
    const ok = speakWithBrowserTts(cleanText, rateMode, wasCancelled, true, onStart, onEnd);
    if (ok) {
      return { ok: true };
    }
  }

  const ctx = getAudioContext();
  if (!ctx) {
    const fallbackOk = speakWithBrowserTts(cleanText, rateMode, wasCancelled, false, onStart, onEnd);
    if (fallbackOk) {
      return { ok: true };
    }
    onEnd?.();
    return { ok: false, error: 'Peramban tidak mendukung pemutaran audio.' };
  }

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // continue
    }
  }

  onStart?.();

  try {
    let audioBuffer = decodedAudioCache.get(cleanText);

    if (!audioBuffer) {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText }),
      });

      if (requestId !== activeRequestId) {
        return { ok: true };
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        audioBase64?: string | null;
        quotaCooldownSeconds?: number;
        error?: string;
      };

      if (!data.audioBase64) {
        const hasVoice = Boolean(findChineseVoice());
        if (hasVoice) {
          speakWithBrowserTts(cleanText, rateMode, wasCancelled, true, onStart, onEnd);
          return { ok: true };
        }
        onEnd?.();
        if (data.quotaCooldownSeconds) {
          return {
            ok: false,
            error: formatCooldownMessage(data.quotaCooldownSeconds),
          };
        }
        return {
          ok: false,
          error: data.error || 'Audio belum dapat diputar saat ini.',
        };
      }

      const rawBuffer = base64ToArrayBuffer(data.audioBase64);
      audioBuffer = await ctx.decodeAudioData(rawBuffer);
      decodedAudioCache.set(cleanText, audioBuffer);
    }

    if (requestId !== activeRequestId) {
      return { ok: true };
    }

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.playbackRate.value = rateMode === 'slow' ? 0.72 : 1.0;
    source.connect(ctx.destination);
    source.onended = () => {
      if (currentSource === source) {
        currentSource = null;
      }
      if (requestId === activeRequestId) {
        onEnd?.();
      }
    };
    currentSource = source;
    source.start(0);
    return { ok: true };
  } catch {
    if (requestId !== activeRequestId) {
      return { ok: true };
    }
    const hasVoice = Boolean(findChineseVoice());
    if (hasVoice) {
      speakWithBrowserTts(cleanText, rateMode, wasCancelled, true, onStart, onEnd);
      return { ok: true };
    }
    onEnd?.();
    return {
      ok: false,
      error: 'Audio tidak dapat diputar saat ini. Pastikan volume perangkat aktif.',
    };
  }
}
