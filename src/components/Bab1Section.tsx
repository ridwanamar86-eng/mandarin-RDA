import { useEffect, useRef, useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, Volume2 } from 'lucide-react';
import { BAB1_GREETINGS, BAB1_NUMBERS, NumberItem } from '../data/curriculum';
import { SpeechRate } from '../utils/speech';
import { ResilientImage } from './ResilientImage';

interface Bab1SectionProps {
  speechRate: SpeechRate;
  onSpeechRateChange: (rate: SpeechRate) => void;
  onSpeak: (text: string, id?: string) => void;
  speakingId: string | null;
  practicedNumbers: number[];
  onTogglePracticedNumber: (num: number) => void;
}

export function Bab1Section({
  speechRate,
  onSpeechRateChange,
  onSpeak,
  speakingId,
  practicedNumbers,
  onTogglePracticedNumber,
}: Bab1SectionProps) {
  const [numberFilter, setNumberFilter] = useState<'all' | '1-10' | '11-19' | '20-30'>('all');
  const [selectedNumber, setSelectedNumber] = useState<NumberItem>(BAB1_NUMBERS[15]); // default 16 (十六)
  const [showGuide, setShowGuide] = useState(true);
  const [hasDrawn, setHasDrawn] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const filteredNumbers = BAB1_NUMBERS.filter((item) =>
    numberFilter === 'all' ? true : item.group === numberFilter
  );

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  useEffect(() => {
    clearCanvas();
  }, [selectedNumber.value]);

  const getPointerPos = (
    e: React.PointerEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setHasDrawn(true);

    const pos = getPointerPos(e, canvas);
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getPointerPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };

  const isPracticed = practicedNumbers.includes(selectedNumber.value);

  return (
    <section id="bab-1" className="py-14 sm:py-16 border-t border-slate-200 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-sm font-medium text-[#C83228] mb-2">
              Bab 1 · 问候与数字
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
              Sapaan Sehari-hari dan Angka 1–30
            </h2>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl mb-5">
              Target pembelajaran: Siswa mampu menggunakan ungkapan sapaan sehari-hari dengan santun serta mengenal, membaca, menyebutkan, dan menulis angka 1–30 dalam huruf Hanzi.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span>Kecepatan Audio:</span>
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => onSpeechRateChange('normal')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    speechRate === 'normal'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Normal
                </button>
                <button
                  type="button"
                  onClick={() => onSpeechRateChange('slow')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    speechRate === 'slow'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Perlahan
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-56 sm:h-64 lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-white">
              <ResilientImage
                src="/src/assets/images/bab1_sapaan_scene_1796725179785.jpg"
                alt="Siswa menyapa guru dengan sopan di halaman sekolah"
                fallbackLabel="Ilustrasi Sapaan Bab 1"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Part A: Greetings */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                01. Ungkapan Sapaan (问候)
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Klik tombol audio pada setiap kartu untuk mendengarkan pelafalan nada Mandarin yang tepat.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              6 Ungkapan Inti
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BAB1_GREETINGS.map((item) => {
              const isSpeaking = speakingId === item.id;
              return (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="font-hanzi text-3xl font-bold text-slate-900 tracking-wide">
                          {item.hanzi}
                        </div>
                        <div className="text-sm font-medium text-[#C83228] mt-1">
                          {item.pinyin}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSpeak(item.hanzi, item.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSpeaking
                            ? 'bg-[#C83228] text-white border-[#C83228]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                        aria-label={`Putar pelafalan ${item.hanzi}`}
                      >
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                        <span>{isSpeaking ? 'Memutar' : 'Dengar'}</span>
                      </button>
                    </div>

                    <div className="text-base font-semibold text-slate-900 mb-1.5">
                      {item.meaning}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.usageNote}
                    </p>
                  </div>

                  {item.pairHanzi && (
                    <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500">Contoh Balasan</div>
                        <div className="text-sm text-slate-800 truncate">
                          <span className="font-hanzi font-semibold">{item.pairHanzi}</span>{' '}
                          <span className="text-slate-500">({item.pairPinyin})</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSpeak(item.pairHanzi!, `${item.id}-pair`)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 shrink-0 cursor-pointer"
                        aria-label={`Dengar balasan ${item.pairHanzi}`}
                      >
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Part B: Numbers 1-30 & Writing Practice */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                02. Angka 1–30 dan Papan Tulis Hanzi (数字一到三十)
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Pilih angka untuk melihat rumus pembentukannya, mendengar pelafalan, dan berlatih menulis di kotak Tian Zi Ge.
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {[
                { id: 'all', label: 'Semua (1–30)' },
                { id: '1-10', label: 'Dasar (1–10)' },
                { id: '11-19', label: 'Belasan (11–19)' },
                { id: '20-30', label: 'Puluhan (20–30)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setNumberFilter(tab.id as typeof numberFilter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    numberFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 cols: Numbers Grid */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-3 border-b border-slate-100">
                <span>Klik angka untuk memilih & memutar suara</span>
                <span className="font-mono tabular-nums">
                  Selesai ditulis: {practicedNumbers.length}/30
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {filteredNumbers.map((item) => {
                  const isSelected = selectedNumber.value === item.value;
                  const done = practicedNumbers.includes(item.value);
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => {
                        setSelectedNumber(item);
                        onSpeak(item.hanzi, `num-${item.value}`);
                      }}
                      className={`relative p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#C83228] text-white border-[#C83228]'
                          : 'bg-slate-50/70 text-slate-900 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span
                          className={`text-xs font-mono font-semibold tabular-nums ${
                            isSelected ? 'text-red-100' : 'text-slate-500'
                          }`}
                        >
                          {item.value}
                        </span>
                        {done && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              isSelected ? 'text-white' : 'text-[#0D7A5F]'
                            }`}
                            aria-label="Sudah dilatih"
                          />
                        )}
                      </div>
                      <div className="font-hanzi text-xl font-bold leading-tight">
                        {item.hanzi}
                      </div>
                      <div
                        className={`text-xs mt-1 truncate ${
                          isSelected ? 'text-red-50' : 'text-slate-600'
                        }`}
                      >
                        {item.pinyin}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 5 cols: Inspector & Tian Zi Ge Writing Canvas */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs text-slate-500 tabular-nums">
                    Angka {selectedNumber.value} · {selectedNumber.indonesian}
                  </div>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="font-hanzi text-4xl font-bold text-slate-900">
                      {selectedNumber.hanzi}
                    </span>
                    <span className="text-lg font-medium text-[#C83228]">
                      {selectedNumber.pinyin}
                    </span>
                  </div>
                  <div className="text-sm text-slate-600 mt-1">
                    Struktur: <span className="font-medium text-slate-800">{selectedNumber.breakdown}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSpeak(selectedNumber.hanzi, `num-${selectedNumber.value}`)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Ucapkan</span>
                </button>
              </div>

              {/* Writing Pad */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    Latihan Menulis (田字格)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowGuide((prev) => !prev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {showGuide ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Sembunyikan Panduan</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Tampilkan Panduan</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>

                {/* Tian Zi Ge Grid */}
                <div className="relative w-full aspect-square max-w-[300px] mx-auto bg-slate-50 border-2 border-slate-300 rounded-lg overflow-hidden select-none touch-none">
                  {/* Crosshair lines */}
                  <div
                    className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px border-l border-dashed border-slate-300 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px border-t border-dashed border-slate-300 pointer-events-none"
                    aria-hidden="true"
                  />
                  {/* Faint Hanzi guide */}
                  {showGuide && (
                    <div
                      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      <span
                        className={`font-hanzi-serif font-bold text-slate-300/75 leading-none ${
                          selectedNumber.hanzi.length === 1
                            ? 'text-[148px]'
                            : selectedNumber.hanzi.length === 2
                            ? 'text-[104px]'
                            : 'text-[76px]'
                        }`}
                      >
                        {selectedNumber.hanzi}
                      </span>
                    </div>
                  )}

                  <canvas
                    ref={canvasRef}
                    width={320}
                    height={320}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="relative z-10 w-full h-full cursor-crosshair touch-none"
                    aria-label={`Area menulis huruf Mandarin ${selectedNumber.hanzi}`}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-slate-500">
                    {hasDrawn ? 'Goresan terekam. Bagus!' : 'Tulis mengikuti garis kotak.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onTogglePracticedNumber(selectedNumber.value)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isPracticed
                        ? 'bg-[#0D7A5F] text-white border-[#0D7A5F]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isPracticed ? 'Sudah Dilatih' : 'Tandai Selesai'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
