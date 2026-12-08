import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { BAB1_NUMBERS, BAB3_PATTERNS, BAB3_VOCAB } from '../data/curriculum';
import { ResilientImage } from './ResilientImage';

interface Bab3SectionProps {
  onSpeak: (text: string, id?: string) => void;
  speakingId: string | null;
}

const PRESET_NAMES = [
  { label: 'Andi', hanzi: '安迪', pinyin: 'Ān dí' },
  { label: 'Siti', hanzi: '西蒂', pinyin: 'Xī dì' },
  { label: 'Budi', hanzi: '布迪', pinyin: 'Bù dí' },
  { label: 'Li Ming', hanzi: '李明', pinyin: 'Lǐ míng' },
];

export function Bab3Section({ onSpeak, speakingId }: Bab3SectionProps) {
  const [studentName, setStudentName] = useState('安迪');
  const [studentPinyin, setStudentPinyin] = useState('Ān dí');
  const [nationality, setNationality] = useState<'印尼' | '中国'>('印尼');
  const [age, setAge] = useState<number>(16);

  const ageData = BAB1_NUMBERS.find((n) => n.value === age) || BAB1_NUMBERS[15];
  const nationalityPinyin = nationality === '印尼' ? 'Yìn ní' : 'Zhōng guó';
  const nationalityIndo = nationality === '印尼' ? 'Indonesia' : 'Tiongkok';

  const cleanName = studentName.trim() || '安迪';
  const line1Hanzi = `我叫${cleanName}。`;
  const line2Hanzi = `我是${nationality}人。`;
  const line3Hanzi = `我${ageData.hanzi}岁。`;
  const fullIntroHanzi = `你好！${line1Hanzi}${line2Hanzi}${line3Hanzi}`;

  return (
    <section id="bab-3" className="py-14 sm:py-16 border-t border-slate-200 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-sm font-medium text-[#C83228] mb-2">
              Bab 3 · 自我介绍
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
              Perkenalan Diri (Nama, Negara, dan Usia)
            </h2>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl mb-5">
              Pelajari cara menanyakan dan memperkenalkan nama, kewarganegaraan (Indonesia atau Tiongkok), serta usia dengan menggabungkan kosakata angka dari Bab 1.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>10 Kosakata Inti</span>
              <span aria-hidden="true">·</span>
              <span>3 Pola Tanya Jawab</span>
              <span aria-hidden="true">·</span>
              <span>Simulator Kartu Perkenalan</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-56 sm:h-64 lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-white">
              <ResilientImage
                src="/src/assets/images/bab3_perkenalan_globe_1796725179166.jpg"
                alt="Dua pelajar dari Indonesia dan Tiongkok saling berkenalan di perpustakaan"
                fallbackLabel="Ilustrasi Perkenalan Diri Bab 3"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Part A: Vocabulary */}
        <div className="space-y-5">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              01. Kosakata Perkenalan Diri (生词)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Klik kata untuk mendengarkan pelafalan dan memahami penggunaannya dalam kalimat.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BAB3_VOCAB.map((item) => {
              const isSpeaking = speakingId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSpeak(item.hanzi, item.id)}
                  className={`p-4 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                    isSpeaking
                      ? 'bg-red-50/70 border-[#C83228]'
                      : 'bg-white border-slate-200 hover:border-slate-300'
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
                  <div className="mt-3 pt-2.5 border-t border-slate-100">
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

        {/* Part B: 3 Core Sentence Patterns */}
        <div className="space-y-5">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              02. Tiga Pola Kalimat Utama (重点句型)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Perhatikan struktur pertanyaan dan jawaban yang sesuai dengan kaidah bahasa Mandarin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {BAB3_PATTERNS.map((pat, index) => (
              <article
                key={pat.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums">Pola 0{index + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak(`${pat.questionHanzi} ${pat.answerHanzi}`, pat.id)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Dengar</span>
                    </button>
                  </div>

                  <div>
                    <div className="text-xs text-slate-500">Pertanyaan</div>
                    <div className="font-hanzi text-xl font-bold text-slate-900 mt-0.5">
                      {pat.questionHanzi}
                    </div>
                    <div className="text-xs font-medium text-[#C83228]">
                      {pat.questionPinyin}
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">
                      {pat.questionMeaning}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <div className="text-xs text-slate-500">Contoh Jawaban</div>
                    <div className="font-hanzi text-xl font-bold text-slate-900 mt-0.5">
                      {pat.answerHanzi}
                    </div>
                    <div className="text-xs font-medium text-[#0D7A5F]">
                      {pat.answerPinyin}
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">
                      {pat.answerMeaning}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2 text-xs text-slate-600">
                  {pat.tokens.map((t, i) => (
                    <span key={i}>
                      <strong className="font-hanzi text-slate-900">{t.hanzi}</strong> ({t.meaning})
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part C: Interactive Self-Introduction Studio */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 cols: Controls */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  03. Simulator Perkenalan Diri
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Atur nama, negara asal, dan usiamu untuk membuat teks perkenalan Mandarin pribadi.
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="student-name-input"
                  className="block text-sm font-medium text-slate-800"
                >
                  Nama Kamu (名字)
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    setStudentPinyin(e.target.value);
                  }}
                  placeholder="Contoh: 安迪 atau Andi"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {PRESET_NAMES.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setStudentName(preset.hanzi);
                        setStudentPinyin(preset.pinyin);
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        studentName === preset.hanzi
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {preset.label} ({preset.hanzi})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-medium text-slate-800">
                  Asal Negara (哪国人)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNationality('印尼')}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-medium border text-left transition-colors cursor-pointer ${
                      nationality === '印尼'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-hanzi font-bold">印尼人</div>
                    <div className={`text-xs ${nationality === '印尼' ? 'text-slate-300' : 'text-slate-500'}`}>
                      Yìn ní rén · Indonesia
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNationality('中国')}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-medium border text-left transition-colors cursor-pointer ${
                      nationality === '中国'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-hanzi font-bold">中国人</div>
                    <div className={`text-xs ${nationality === '中国' ? 'text-slate-300' : 'text-slate-500'}`}>
                      Zhōng guó rén · Tiongkok
                    </div>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="age-slider" className="font-medium text-slate-800">
                    Usia: <span className="tabular-nums font-semibold">{age} tahun</span>
                  </label>
                  <span className="font-hanzi text-sm font-semibold text-[#C83228]">
                    {ageData.hanzi}岁 ({ageData.pinyin} suì)
                  </span>
                </div>
                <input
                  id="age-slider"
                  type="range"
                  min={1}
                  max={30}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-[#C83228] cursor-pointer"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 tabular-nums">
                  <span>1 (一)</span>
                  <span>16 (十六)</span>
                  <span>30 (三十)</span>
                </div>
              </div>
            </div>

            {/* Right 7 cols: Live Output Card */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs text-slate-500">Kartu Perkenalan Mandarin</div>
                  <div className="font-hanzi text-xl font-bold text-slate-900 mt-0.5">
                    自我介绍 (Zì wǒ jiè shào)
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(fullIntroHanzi, 'bab3-full-intro')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C83228] text-white text-sm font-medium hover:bg-[#A8261E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Putar Perkenalan</span>
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-hanzi text-xl sm:text-2xl font-bold text-slate-900">
                      {line1Hanzi}
                    </div>
                    <div className="text-sm font-medium text-[#C83228] mt-0.5">
                      Wǒ jiào {studentPinyin || cleanName}.
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">
                      Nama saya {studentName === '安迪' ? 'Andi' : studentName === '西蒂' ? 'Siti' : studentName === '布迪' ? 'Budi' : studentName === '李明' ? 'Li Ming' : cleanName}.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(line1Hanzi, 'bab3-line1')}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 shrink-0 cursor-pointer"
                    aria-label="Putar kalimat nama"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-hanzi text-xl sm:text-2xl font-bold text-slate-900">
                      {line2Hanzi}
                    </div>
                    <div className="text-sm font-medium text-[#C83228] mt-0.5">
                      Wǒ shì {nationalityPinyin} rén.
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">
                      Saya orang {nationalityIndo}.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(line2Hanzi, 'bab3-line2')}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 shrink-0 cursor-pointer"
                    aria-label="Putar kalimat kewarganegaraan"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-hanzi text-xl sm:text-2xl font-bold text-slate-900">
                      {line3Hanzi}
                    </div>
                    <div className="text-sm font-medium text-[#C83228] mt-0.5">
                      Wǒ {ageData.pinyin} suì.
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">
                      Saya berumur {ageData.indonesian.toLowerCase()} tahun.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(line3Hanzi, 'bab3-line3')}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 shrink-0 cursor-pointer"
                    aria-label="Putar kalimat usia"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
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
