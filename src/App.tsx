import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, PenTool, Volume2 } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { ResilientImage } from './components/ResilientImage';
import { Bab1Section } from './components/Bab1Section';
import { Bab2Section } from './components/Bab2Section';
import { Bab3Section } from './components/Bab3Section';
import { QuizSection } from './components/QuizSection';
import { playMandarinAudio, SpeechRate } from './utils/speech';

const STORAGE_PRACTICED_KEY = 'mandarin_kita_practiced_numbers';
const STORAGE_BEST_SCORE_KEY = 'mandarin_kita_best_quiz_score';

export default function App() {
  const [speechRate, setSpeechRate] = useState<SpeechRate>('normal');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const [practicedNumbers, setPracticedNumbers] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PRACTICED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [bestScore, setBestScore] = useState<number | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BEST_SCORE_KEY);
      if (raw !== null) {
        const num = Number(raw);
        if (!Number.isNaN(num)) return num;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRACTICED_KEY, JSON.stringify(practicedNumbers));
    } catch {
      // ignore storage errors
    }
  }, [practicedNumbers]);

  const handleSaveScore = (scorePercent: number) => {
    setBestScore((prev) => {
      const next = prev === null ? scorePercent : Math.max(prev, scorePercent);
      try {
        localStorage.setItem(STORAGE_BEST_SCORE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleTogglePracticedNumber = (num: number) => {
    setPracticedNumbers((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const handleSpeak = async (text: string, id?: string) => {
    setAudioNotice(null);
    const result = await playMandarinAudio(
      text,
      speechRate,
      () => setSpeakingId(id ?? text),
      () => setSpeakingId(null)
    );
    if (!result.ok && result.error) {
      setAudioNotice(result.error);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="beranda" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Focal Anchor */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                  <span>Kurikulum Dasar Bahasa Mandarin</span>
                  <span aria-hidden="true">·</span>
                  <span>Bab 1–3</span>
                  <span aria-hidden="true">·</span>
                  <span>Audio &amp; Latihan Menulis</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 tracking-tight leading-[1.15]">
                  Kuasai Sapaan, Angka, Hobi, dan Perkenalan Bahasa Mandarin
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Media pembelajaran interaktif dengan huruf Hanzi, Pinyin bernada, pelafalan suara langsung, papan tulis kotak Tian Zi Ge untuk angka 1–30, serta simulator dialog sehari-hari.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('bab-1')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C83228] text-white text-sm font-semibold hover:bg-[#A8261E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Mulai Bab 1</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('kuis')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Uji Pemahaman</span>
                  </button>
                </div>

                {audioNotice && (
                  <p className="text-xs text-[#C83228]" role="status">
                    {audioNotice}
                  </p>
                )}
              </div>

              {/* Right Hero Illustration */}
              <div className="lg:col-span-5">
                <div className="h-64 sm:h-80 lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-white">
                  <ResilientImage
                    src="/src/assets/images/hero_mandarin_study_1796725178994.jpg"
                    alt="Meja belajar kaligrafi Mandarin dengan kuas, batu tinta, kertas latihan, dan buku catatan"
                    fallbackLabel="Meja Belajar Bahasa Mandarin"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4-Column Curriculum Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('bab-1')}
                className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-slate-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span>Bab 1 · 问候与数字</span>
                  <Volume2 className="w-4 h-4 text-[#C83228]" aria-hidden="true" />
                </div>
                <div className="text-base font-bold text-slate-900">
                  Sapaan &amp; Angka 1–30
                </div>
                <div className="text-xs text-slate-600 mt-1 tabular-nums">
                  6 Sapaan · {practicedNumbers.length}/30 Angka Dilatih
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('bab-2')}
                className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-slate-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span>Bab 2 · 爱好</span>
                  <BookOpen className="w-4 h-4 text-[#C83228]" aria-hidden="true" />
                </div>
                <div className="text-base font-bold text-slate-900">
                  Hobi &amp; Kegemaran
                </div>
                <div className="text-xs text-slate-600 mt-1 tabular-nums">
                  13 Kosakata · Studio Kalimat
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('bab-3')}
                className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-slate-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span>Bab 3 · 自我介绍</span>
                  <PenTool className="w-4 h-4 text-[#C83228]" aria-hidden="true" />
                </div>
                <div className="text-base font-bold text-slate-900">
                  Perkenalan Diri
                </div>
                <div className="text-xs text-slate-600 mt-1 tabular-nums">
                  10 Kosakata · 3 Pola Kalimat
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('kuis')}
                className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-slate-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span>Evaluasi · Bab 1–3</span>
                  <span className="font-mono font-semibold text-[#0D7A5F] tabular-nums">
                    {bestScore !== null ? `${bestScore}%` : 'Siap'}
                  </span>
                </div>
                <div className="text-base font-bold text-slate-900">
                  Kuis Interaktif
                </div>
                <div className="text-xs text-slate-600 mt-1 tabular-nums">
                  9 Soal Pilihan Ganda &amp; Audio
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Chapter 1 */}
        <Bab1Section
          speechRate={speechRate}
          onSpeechRateChange={setSpeechRate}
          onSpeak={handleSpeak}
          speakingId={speakingId}
          practicedNumbers={practicedNumbers}
          onTogglePracticedNumber={handleTogglePracticedNumber}
        />

        {/* Chapter 2 */}
        <Bab2Section onSpeak={handleSpeak} speakingId={speakingId} />

        {/* Chapter 3 */}
        <Bab3Section onSpeak={handleSpeak} speakingId={speakingId} />

        {/* Quiz */}
        <QuizSection
          onSpeak={handleSpeak}
          bestScore={bestScore}
          onSaveScore={handleSaveScore}
        />
      </main>

      {audioNotice && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 max-w-sm bg-white border border-red-200 rounded-xl shadow-lg p-4 flex items-start justify-between gap-3"
        >
          <p className="text-xs text-[#C83228] font-medium leading-relaxed">
            {audioNotice}
          </p>
          <button
            type="button"
            onClick={() => setAudioNotice(null)}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 shrink-0 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div>
            Mandarin Kita · Materi Pembelajaran Bahasa Mandarin Bab 1–3
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => scrollToSection('bab-1')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Bab 1
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('bab-2')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Bab 2
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('bab-3')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Bab 3
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('kuis')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Kuis
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
