import { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw, Volume2 } from 'lucide-react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/curriculum';

interface QuizSectionProps {
  onSpeak: (text: string, id?: string) => void;
  bestScore: number | null;
  onSaveScore: (scorePercent: number) => void;
}

export function QuizSection({ onSpeak, bestScore, onSaveScore }: QuizSectionProps) {
  const [chapterFilter, setChapterFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const questions: QuizQuestion[] = QUIZ_QUESTIONS.filter((q) =>
    chapterFilter === 'all' ? true : q.chapter === chapterFilter
  );

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const correctCount = Object.values(answers).filter(Boolean).length;

  const handleFilterChange = (filter: 'all' | 1 | 2 | 3) => {
    setChapterFilter(filter);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  const handleSelectOption = (optionId: string) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionId);
    const isCorrect = optionId === currentQuestion.correctOptionId;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: isCorrect,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const finalCorrect = Object.values(answers).filter(Boolean).length;
      const percent = Math.round((finalCorrect / totalQuestions) * 100);
      onSaveScore(percent);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  return (
    <section id="kuis" className="py-14 sm:py-16 border-t border-slate-200 bg-white scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-[#C83228] mb-2">
              Evaluasi Pemahaman · Bab 1–3
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Kuis Latihan Bahasa Mandarin
            </h2>
            <p className="text-slate-600 text-base mt-2 max-w-2xl">
              Uji pemahamanmu mengenai sapaan, angka 1–30, kosakata hobi, dan pola kalimat perkenalan diri.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
            {[
              { id: 'all', label: 'Semua Bab (9)' },
              { id: 1, label: 'Bab 1 (3)' },
              { id: 2, label: 'Bab 2 (3)' },
              { id: 3, label: 'Bab 3 (3)' },
            ].map((tab) => (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => handleFilterChange(tab.id as 'all' | 1 | 2 | 3)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  chapterFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8">
          {finished ? (
            <div className="max-w-xl mx-auto text-center space-y-5 py-4">
              <div className="text-sm font-medium text-slate-500">
                Hasil Evaluasi Selesai
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-slate-900 font-mono tabular-nums">
                {Math.round((correctCount / totalQuestions) * 100)}%
              </div>
              <p className="text-base text-slate-700">
                Kamu menjawab benar{' '}
                <strong className="tabular-nums text-slate-900">{correctCount}</strong> dari{' '}
                <strong className="tabular-nums text-slate-900">{totalQuestions}</strong> soal.
                {bestScore !== null && (
                  <span className="block text-sm text-slate-500 mt-1 tabular-nums">
                    Skor terbaik tersimpan: {bestScore}%
                  </span>
                )}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C83228] text-white text-sm font-medium hover:bg-[#A8261E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Ulangi Kuis</span>
                </button>
              </div>
            </div>
          ) : currentQuestion ? (
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Progress Bar */}
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                <span className="font-mono tabular-nums">
                  Soal {currentIndex + 1} dari {totalQuestions} · Bab {currentQuestion.chapter}
                </span>
                <span className="font-mono tabular-nums">
                  Benar sementara: {correctCount}
                </span>
              </div>

              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C83228] transition-all duration-200"
                  style={{
                    width: `${((currentIndex + (selectedOption ? 1 : 0)) / totalQuestions) * 100}%`,
                  }}
                />
              </div>

              {/* Question Prompt */}
              <div className="space-y-4">
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                  {currentQuestion.prompt}
                </h3>

                {(currentQuestion.hanziDisplay || currentQuestion.audioText) && (
                  <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      {currentQuestion.hanziDisplay && (
                        <div className="font-hanzi text-2xl sm:text-3xl font-bold text-slate-900">
                          {currentQuestion.hanziDisplay}
                        </div>
                      )}
                      {currentQuestion.pinyinHint && (
                        <div className="text-sm font-medium text-[#C83228] mt-1">
                          {currentQuestion.pinyinHint}
                        </div>
                      )}
                    </div>

                    {currentQuestion.audioText && (
                      <button
                        type="button"
                        onClick={() => onSpeak(currentQuestion.audioText!, `quiz-${currentQuestion.id}`)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-xs font-medium hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4 text-[#C83228]" aria-hidden="true" />
                        <span>Dengar Audio</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt) => {
                  const isAnswered = selectedOption !== null;
                  const isSelected = selectedOption === opt.id;
                  const isCorrect = opt.id === currentQuestion.correctOptionId;

                  let stateStyle =
                    'bg-white border-slate-200 text-slate-900 hover:border-slate-400';
                  if (isAnswered) {
                    if (isCorrect) {
                      stateStyle = 'bg-emerald-50 border-[#0D7A5F] text-slate-900';
                    } else if (isSelected && !isCorrect) {
                      stateStyle = 'bg-red-50 border-[#C83228] text-slate-900';
                    } else {
                      stateStyle = 'bg-white border-slate-200 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`p-4 rounded-xl border text-left transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${stateStyle}`}
                    >
                      <div>
                        <div className="font-hanzi text-base font-semibold">
                          {opt.label}
                        </div>
                        {opt.sublabel && (
                          <div className="text-xs text-slate-500 mt-0.5">
                            {opt.sublabel}
                          </div>
                        )}
                      </div>

                      {isAnswered && isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D7A5F] shrink-0">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Benar</span>
                        </span>
                      )}

                      {isAnswered && isSelected && !isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C83228] shrink-0">
                          <AlertCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Keliru</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Button */}
              {selectedOption !== null && (
                <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-900">
                      {selectedOption === currentQuestion.correctOptionId
                        ? 'Jawaban Tepat'
                        : 'Pembahasan'}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {currentIndex + 1 < totalQuestions ? 'Soal Berikutnya' : 'Lihat Hasil'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
