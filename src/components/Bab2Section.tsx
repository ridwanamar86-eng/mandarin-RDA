import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { BAB2_VOCAB, VocabItem } from '../data/curriculum';
import { ResilientImage } from './ResilientImage';

interface Bab2SectionProps {
  onSpeak: (text: string, id?: string) => void;
  speakingId: string | null;
}

export function Bab2Section({ onSpeak, speakingId }: Bab2SectionProps) {
  const [vocabFilter, setVocabFilter] = useState<'all' | 'core' | 'hobby'>('all');
  const hobbies = BAB2_VOCAB.filter((v) => v.category === 'hobby');
  const [selectedHobby, setSelectedHobby] = useState<VocabItem>(hobbies[0]); // 唱歌

  const filteredVocab = BAB2_VOCAB.filter((item) =>
    vocabFilter === 'all' ? true : item.category === vocabFilter
  );

  const fullQuestionHanzi = '你的爱好是什么？';
  const fullAnswerHanzi = `我的爱好是${selectedHobby.hanzi}。`;
  const fullAnswerPinyin = `Wǒ de ài hào shì ${selectedHobby.pinyin}.`;
  const fullAnswerMeaning = `Hobi saya adalah ${selectedHobby.meaning.toLowerCase()}.`;

  return (
    <section id="bab-2" className="py-14 sm:py-16 border-t border-slate-200 bg-white scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="h-56 sm:h-64 lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <ResilientImage
                src="/src/assets/images/bab2_hobi_collage_1796725178826.jpg"
                alt="Ilustrasi berbagai hobi siswa seperti menyanyi, melukis, membaca buku, mendengarkan musik, dan menonton film"
                fallbackLabel="Ilustrasi Hobi Bab 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <div className="text-sm font-medium text-[#C83228] mb-2">
              Bab 2 · 爱好
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
              Kosakata dan Pola Kalimat Hobi
            </h2>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl mb-5">
              Pelajari 13 kosakata inti tentang hobi dan kegemaran, lalu susun kalimat tanya jawab menggunakan pola “你的爱好是什么？” dan “我的爱好是……”.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>6 Kata Dasar</span>
              <span aria-hidden="true">·</span>
              <span>7 Jenis Hobi</span>
              <span aria-hidden="true">·</span>
              <span>2 Pola Kalimat Utama</span>
            </div>
          </div>
        </div>

        {/* Part A: Vocabulary */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                01. Daftar Kosakata Hobi (生词)
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Klik setiap kartu kosakata untuk mendengar cara pengucapannya.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start sm:self-auto">
              {[
                { id: 'all', label: 'Semua (13)' },
                { id: 'core', label: 'Kata Dasar (6)' },
                { id: 'hobby', label: 'Hobi (7)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setVocabFilter(tab.id as typeof vocabFilter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    vocabFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredVocab.map((item) => {
              const isSpeaking = speakingId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSpeak(item.hanzi, item.id)}
                  className={`p-4 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                    isSpeaking
                      ? 'bg-red-50/70 border-[#C83228]'
                      : 'bg-[#F8FAFC] border-slate-200 hover:bg-slate-100/80'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-hanzi text-2xl font-bold text-slate-900">
                        {item.hanzi}
                      </span>
                      <Volume2
                        className={`w-4 h-4 shrink-0 mt-1 ${
                          isSpeaking ? 'text-[#C83228]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="text-sm font-medium text-[#C83228] mt-1">
                      {item.pinyin}
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/80">
                    <div className="text-sm font-semibold text-slate-900">
                      {item.meaning}
                    </div>
                    {item.usageNote && (
                      <div className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                        {item.usageNote}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Part B: Interactive Sentence Pattern Studio */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                02. Studio Pola Kalimat (句型练习)
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Pilih salah satu aktivitas hobi di bawah untuk merangkai dialog lengkap secara langsung.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onSpeak(`${fullQuestionHanzi} ${fullAnswerHanzi}`, 'bab2-dialogue')
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C83228] text-white text-sm font-medium hover:bg-[#A8261E] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Putar Dialog Lengkap</span>
            </button>
          </div>

          {/* Hobby Selector Buttons */}
          <div className="flex flex-wrap gap-2">
            {hobbies.map((hobby) => {
              const active = selectedHobby.id === hobby.id;
              return (
                <button
                  key={hobby.id}
                  type="button"
                  onClick={() => {
                    setSelectedHobby(hobby);
                    onSpeak(`我的爱好是${hobby.hanzi}`, `builder-${hobby.id}`);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="font-hanzi mr-1.5">{hobby.hanzi}</span>
                  <span className={active ? 'text-slate-300' : 'text-slate-500'}>
                    ({hobby.meaning})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Question & Answer Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Question */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">
                  Pertanyaan · Penanya (A)
                </span>
                <button
                  type="button"
                  onClick={() => onSpeak(fullQuestionHanzi, 'bab2-q')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dengar</span>
                </button>
              </div>
              <div className="font-hanzi text-2xl sm:text-3xl font-bold text-slate-900">
                {fullQuestionHanzi}
              </div>
              <div className="text-sm font-medium text-[#C83228]">
                Nǐ de ài hào shì shén me?
              </div>
              <div className="text-sm text-slate-700">
                Apa hobimu?
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs text-slate-600">
                <span><strong className="font-hanzi text-slate-900">你</strong> (kamu)</span>
                <span><strong className="font-hanzi text-slate-900">的</strong> (-mu)</span>
                <span><strong className="font-hanzi text-slate-900">爱好</strong> (hobi)</span>
                <span><strong className="font-hanzi text-slate-900">是</strong> (adalah)</span>
                <span><strong className="font-hanzi text-slate-900">什么</strong> (apa)</span>
              </div>
            </div>

            {/* Answer */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">
                  Jawaban · Penjawab (B)
                </span>
                <button
                  type="button"
                  onClick={() => onSpeak(fullAnswerHanzi, 'bab2-a')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dengar</span>
                </button>
              </div>
              <div className="font-hanzi text-2xl sm:text-3xl font-bold text-slate-900">
                我的爱好是<span className="text-[#C83228]">{selectedHobby.hanzi}</span>。
              </div>
              <div className="text-sm font-medium text-[#C83228]">
                {fullAnswerPinyin}
              </div>
              <div className="text-sm text-slate-700">
                {fullAnswerMeaning}
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs text-slate-600">
                <span><strong className="font-hanzi text-slate-900">我</strong> (saya)</span>
                <span><strong className="font-hanzi text-slate-900">的</strong> (-ku)</span>
                <span><strong className="font-hanzi text-slate-900">爱好</strong> (hobi)</span>
                <span><strong className="font-hanzi text-slate-900">是</strong> (adalah)</span>
                <span><strong className="font-hanzi text-[#C83228]">{selectedHobby.hanzi}</strong> ({selectedHobby.meaning.toLowerCase()})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
