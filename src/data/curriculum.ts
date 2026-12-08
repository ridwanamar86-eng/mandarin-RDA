export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  usageNote?: string;
  category?: 'core' | 'hobby';
  pairHanzi?: string;
  pairPinyin?: string;
  pairMeaning?: string;
}

export interface NumberItem {
  value: number;
  hanzi: string;
  pinyin: string;
  indonesian: string;
  breakdown: string;
  group: '1-10' | '11-19' | '20-30';
}

export interface SentencePattern {
  id: string;
  questionHanzi: string;
  questionPinyin: string;
  questionMeaning: string;
  answerHanzi: string;
  answerPinyin: string;
  answerMeaning: string;
  tokens: Array<{
    hanzi: string;
    pinyin: string;
    meaning: string;
  }>;
}

export interface QuizQuestion {
  id: string;
  chapter: 1 | 2 | 3;
  type: 'meaning' | 'audio' | 'pattern';
  prompt: string;
  hanziDisplay?: string;
  pinyinHint?: string;
  audioText?: string;
  options: Array<{
    id: string;
    label: string;
    sublabel?: string;
  }>;
  correctOptionId: string;
  explanation: string;
}

export const BAB1_GREETINGS: VocabItem[] = [
  {
    id: 'greet-nihao',
    hanzi: '你好',
    pinyin: 'nǐ hǎo',
    meaning: 'Halo / Apa kabar',
    usageNote: 'Sapaan umum yang ramah kepada teman atau orang yang baru dikenal.',
    pairHanzi: '你好！',
    pairPinyin: 'nǐ hǎo!',
    pairMeaning: 'Halo juga!',
  },
  {
    id: 'greet-laoshihao',
    hanzi: '老师好',
    pinyin: 'lǎo shī hǎo',
    meaning: 'Halo Guru / Selamat pagi Guru',
    usageNote: 'Sapaan hormat kepada guru saat bertemu atau memulai kelas.',
    pairHanzi: '同学们好！',
    pairPinyin: 'tóng xué men hǎo!',
    pairMeaning: 'Halo murid-murid!',
  },
  {
    id: 'greet-xiexie',
    hanzi: '谢谢',
    pinyin: 'xiè xie',
    meaning: 'Terima kasih',
    usageNote: 'Digunakan saat berterima kasih atas bantuan atau kebaikan orang lain.',
    pairHanzi: '不客气',
    pairPinyin: 'bú kè qi',
    pairMeaning: 'Sama-sama',
  },
  {
    id: 'greet-bukeqi',
    hanzi: '不客气',
    pinyin: 'bú kè qi',
    meaning: 'Sama-sama / Jangan sungkan',
    usageNote: 'Nada 不 berubah dari bù menjadi bú karena diikuti nada ke-4 (kè).',
    pairHanzi: '谢谢',
    pairPinyin: 'xiè xie',
    pairMeaning: 'Terima kasih',
  },
  {
    id: 'greet-zaijian',
    hanzi: '再见',
    pinyin: 'zài jiàn',
    meaning: 'Sampai jumpa',
    usageNote: 'Ungkapan perpisahan sehari-hari saat berpisah dengan teman.',
    pairHanzi: '再见！',
    pairPinyin: 'zài jiàn!',
    pairMeaning: 'Sampai jumpa lagi!',
  },
  {
    id: 'greet-laoshizaijian',
    hanzi: '老师再见',
    pinyin: 'lǎo shī zài jiàn',
    meaning: 'Sampai jumpa Guru',
    usageNote: 'Sapaan perpisahan yang sopan kepada guru setelah pelajaran selesai.',
    pairHanzi: '再见，路上小心！',
    pairPinyin: 'zài jiàn, lù shang xiǎo xīn!',
    pairMeaning: 'Sampai jumpa, hati-hati di jalan!',
  },
];

export const BAB1_NUMBERS: NumberItem[] = [
  { value: 1, hanzi: '一', pinyin: 'yī', indonesian: 'Satu', breakdown: 'Angka dasar (1 goresan)', group: '1-10' },
  { value: 2, hanzi: '二', pinyin: 'èr', indonesian: 'Dua', breakdown: 'Angka dasar (2 goresan)', group: '1-10' },
  { value: 3, hanzi: '三', pinyin: 'sān', indonesian: 'Tiga', breakdown: 'Angka dasar (3 goresan)', group: '1-10' },
  { value: 4, hanzi: '四', pinyin: 'sì', indonesian: 'Empat', breakdown: 'Angka dasar', group: '1-10' },
  { value: 5, hanzi: '五', pinyin: 'wǔ', indonesian: 'Lima', breakdown: 'Angka dasar', group: '1-10' },
  { value: 6, hanzi: '六', pinyin: 'liù', indonesian: 'Enam', breakdown: 'Angka dasar', group: '1-10' },
  { value: 7, hanzi: '七', pinyin: 'qī', indonesian: 'Tujuh', breakdown: 'Angka dasar', group: '1-10' },
  { value: 8, hanzi: '八', pinyin: 'bā', indonesian: 'Delapan', breakdown: 'Angka dasar', group: '1-10' },
  { value: 9, hanzi: '九', pinyin: 'jiǔ', indonesian: 'Sembilan', breakdown: 'Angka dasar', group: '1-10' },
  { value: 10, hanzi: '十', pinyin: 'shí', indonesian: 'Sepuluh', breakdown: 'Puluhan dasar (10)', group: '1-10' },
  { value: 11, hanzi: '十一', pinyin: 'shí yī', indonesian: 'Sebelas', breakdown: '十 (10) + 一 (1)', group: '11-19' },
  { value: 12, hanzi: '十二', pinyin: 'shí èr', indonesian: 'Dua belas', breakdown: '十 (10) + 二 (2)', group: '11-19' },
  { value: 13, hanzi: '十三', pinyin: 'shí sān', indonesian: 'Tiga belas', breakdown: '十 (10) + 三 (3)', group: '11-19' },
  { value: 14, hanzi: '十四', pinyin: 'shí sì', indonesian: 'Empat belas', breakdown: '十 (10) + 四 (4)', group: '11-19' },
  { value: 15, hanzi: '十五', pinyin: 'shí wǔ', indonesian: 'Lima belas', breakdown: '十 (10) + 五 (5)', group: '11-19' },
  { value: 16, hanzi: '十六', pinyin: 'shí liù', indonesian: 'Enam belas', breakdown: '十 (10) + 六 (6)', group: '11-19' },
  { value: 17, hanzi: '十七', pinyin: 'shí qī', indonesian: 'Tujuh belas', breakdown: '十 (10) + 七 (7)', group: '11-19' },
  { value: 18, hanzi: '十八', pinyin: 'shí bā', indonesian: 'Delapan belas', breakdown: '十 (10) + 八 (8)', group: '11-19' },
  { value: 19, hanzi: '十九', pinyin: 'shí jiǔ', indonesian: 'Sembilan belas', breakdown: '十 (10) + 九 (9)', group: '11-19' },
  { value: 20, hanzi: '二十', pinyin: 'èr shí', indonesian: 'Dua puluh', breakdown: '二 (2) × 十 (10)', group: '20-30' },
  { value: 21, hanzi: '二十一', pinyin: 'èr shí yī', indonesian: 'Dua puluh satu', breakdown: '二十 (20) + 一 (1)', group: '20-30' },
  { value: 22, hanzi: '二十二', pinyin: 'èr shí èr', indonesian: 'Dua puluh dua', breakdown: '二十 (20) + 二 (2)', group: '20-30' },
  { value: 23, hanzi: '二十三', pinyin: 'èr shí sān', indonesian: 'Dua puluh tiga', breakdown: '二十 (20) + 三 (3)', group: '20-30' },
  { value: 24, hanzi: '二十四', pinyin: 'èr shí sì', indonesian: 'Dua puluh empat', breakdown: '二十 (20) + 四 (4)', group: '20-30' },
  { value: 25, hanzi: '二十五', pinyin: 'èr shí wǔ', indonesian: 'Dua puluh lima', breakdown: '二十 (20) + 五 (5)', group: '20-30' },
  { value: 26, hanzi: '二十六', pinyin: 'èr shí liù', indonesian: 'Dua puluh enam', breakdown: '二十 (20) + 六 (6)', group: '20-30' },
  { value: 27, hanzi: '二十七', pinyin: 'èr shí qī', indonesian: 'Dua puluh tujuh', breakdown: '二十 (20) + 七 (7)', group: '20-30' },
  { value: 28, hanzi: '二十八', pinyin: 'èr shí bā', indonesian: 'Dua puluh delapan', breakdown: '二十 (20) + 八 (8)', group: '20-30' },
  { value: 29, hanzi: '二十九', pinyin: 'èr shí jiǔ', indonesian: 'Dua puluh sembilan', breakdown: '二十 (20) + 九 (9)', group: '20-30' },
  { value: 30, hanzi: '三十', pinyin: 'sān shí', indonesian: 'Tiga puluh', breakdown: '三 (3) × 十 (10)', group: '20-30' },
];

export const BAB2_VOCAB: VocabItem[] = [
  { id: 'h-wo', hanzi: '我', pinyin: 'wǒ', meaning: 'Saya', category: 'core', usageNote: 'Kata ganti orang pertama tunggal.' },
  { id: 'h-ni', hanzi: '你', pinyin: 'nǐ', meaning: 'Kamu', category: 'core', usageNote: 'Kata ganti orang kedua tunggal.' },
  { id: 'h-de', hanzi: '的', pinyin: 'de', meaning: 'Kepunyaan / -nya', category: 'core', usageNote: 'Penghubung kepemilikan, misal 我的 (milik saya).' },
  { id: 'h-aihao', hanzi: '爱好', pinyin: 'ài hào', meaning: 'Hobi', category: 'core', usageNote: 'Kata benda untuk kegemaran atau hobi.' },
  { id: 'h-shi', hanzi: '是', pinyin: 'shì', meaning: 'Adalah', category: 'core', usageNote: 'Kata kerja penghubung (to be).' },
  { id: 'h-shenme', hanzi: '什么', pinyin: 'shén me', meaning: 'Apa', category: 'core', usageNote: 'Kata tanya untuk menanyakan benda/hal.' },
  { id: 'h-changge', hanzi: '唱歌', pinyin: 'chàng gē', meaning: 'Bernyanyi', category: 'hobby', usageNote: '唱 (menyanyi) + 歌 (lagu).' },
  { id: 'h-tiaowu', hanzi: '跳舞', pinyin: 'tiào wǔ', meaning: 'Menari', category: 'hobby', usageNote: '跳 (melompat/menari) + 舞 (tarian).' },
  { id: 'h-huahua', hanzi: '画画', pinyin: 'huà huà', meaning: 'Menggambar / Melukis', category: 'hobby', usageNote: '画 pertama kata kerja, 画 kedua kata benda (gambar).' },
  { id: 'h-kandianying', hanzi: '看电影', pinyin: 'kàn diàn yǐng', meaning: 'Menonton film', category: 'hobby', usageNote: '看 (melihat/menonton) + 电影 (film).' },
  { id: 'h-tingyinyue', hanzi: '听音乐', pinyin: 'tīng yīn yuè', meaning: 'Mendengarkan musik', category: 'hobby', usageNote: '听 (mendengar) + 音乐 (musik).' },
  { id: 'h-kanshu', hanzi: '看书', pinyin: 'kàn shū', meaning: 'Membaca buku', category: 'hobby', usageNote: '看 (melihat/membaca) + 书 (buku).' },
  { id: 'h-wanyouxi', hanzi: '玩游戏', pinyin: 'wán yóu xì', meaning: 'Bermain game', category: 'hobby', usageNote: '玩 (bermain) + 游戏 (permainan/game).' },
];

export const BAB3_VOCAB: VocabItem[] = [
  { id: 'p-jiao', hanzi: '叫', pinyin: 'jiào', meaning: 'Dipanggil / bernama', usageNote: 'Digunakan sebelum menyebut nama: 我叫……' },
  { id: 'p-mingzi', hanzi: '名字', pinyin: 'míng zi', meaning: 'Nama', usageNote: 'Kata benda untuk nama seseorang.' },
  { id: 'p-na', hanzi: '哪', pinyin: 'nǎ', meaning: 'Mana / yang mana', usageNote: 'Kata tanya pilihan, misal 哪国 (negara mana).' },
  { id: 'p-guo', hanzi: '国', pinyin: 'guó', meaning: 'Negara', usageNote: 'Menunjukkan negara atau kebangsaan.' },
  { id: 'p-ren', hanzi: '人', pinyin: 'rén', meaning: 'Orang / warga', usageNote: 'Ditambahkan setelah nama negara: 印尼人.' },
  { id: 'p-yinni', hanzi: '印尼', pinyin: 'Yìn ní', meaning: 'Indonesia', usageNote: 'Singkatan resmi bahasa Mandarin untuk Indonesia.' },
  { id: 'p-zhongguo', hanzi: '中国', pinyin: 'Zhōng guó', meaning: 'Tiongkok / China', usageNote: 'Secara harfiah berarti "Negara Tengah".' },
  { id: 'p-duo', hanzi: '多', pinyin: 'duō', meaning: 'Seberapa / banyak', usageNote: 'Dalam 多大 digunakan untuk menanyakan tingkatan usia.' },
  { id: 'p-da', hanzi: '大', pinyin: 'dà', meaning: 'Besar / tua (umur)', usageNote: 'Dipadukan dengan 多 menjadi 多大 (berapa umurmu?).' },
  { id: 'p-sui', hanzi: '岁', pinyin: 'suì', meaning: 'Tahun (usia)', usageNote: 'Satuan umur setelah angka, misal 十六岁 (16 tahun).' },
];

export const BAB3_PATTERNS: SentencePattern[] = [
  {
    id: 'pat-name',
    questionHanzi: '你叫什么名字？',
    questionPinyin: 'Nǐ jiào shén me míng zi?',
    questionMeaning: 'Siapa namamu?',
    answerHanzi: '我叫安迪。',
    answerPinyin: 'Wǒ jiào Ān dí.',
    answerMeaning: 'Nama saya Andi.',
    tokens: [
      { hanzi: '你', pinyin: 'nǐ', meaning: 'kamu' },
      { hanzi: '叫', pinyin: 'jiào', meaning: 'bernama' },
      { hanzi: '什么', pinyin: 'shén me', meaning: 'apa' },
      { hanzi: '名字', pinyin: 'míng zi', meaning: 'nama' },
    ],
  },
  {
    id: 'pat-country',
    questionHanzi: '你是哪国人？',
    questionPinyin: 'Nǐ shì nǎ guó rén?',
    questionMeaning: 'Kamu orang negara mana?',
    answerHanzi: '我是印尼人。',
    answerPinyin: 'Wǒ shì Yìn ní rén.',
    answerMeaning: 'Saya orang Indonesia.',
    tokens: [
      { hanzi: '你', pinyin: 'nǐ', meaning: 'kamu' },
      { hanzi: '是', pinyin: 'shì', meaning: 'adalah' },
      { hanzi: '哪', pinyin: 'nǎ', meaning: 'mana' },
      { hanzi: '国', pinyin: 'guó', meaning: 'negara' },
      { hanzi: '人', pinyin: 'rén', meaning: 'orang' },
    ],
  },
  {
    id: 'pat-age',
    questionHanzi: '你多大？',
    questionPinyin: 'Nǐ duō dà?',
    questionMeaning: 'Berapa umurmu?',
    answerHanzi: '我十六岁。',
    answerPinyin: 'Wǒ shí liù suì.',
    answerMeaning: 'Saya berumur enam belas tahun.',
    tokens: [
      { hanzi: '你', pinyin: 'nǐ', meaning: 'kamu' },
      { hanzi: '多', pinyin: 'duō', meaning: 'seberapa' },
      { hanzi: '大', pinyin: 'dà', meaning: 'tua / besar' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-1',
    chapter: 1,
    type: 'meaning',
    prompt: 'Jika temanmu mengucapkan “谢谢 (xiè xie)”, jawaban yang paling tepat adalah…',
    hanziDisplay: '谢谢',
    pinyinHint: 'xiè xie',
    audioText: '谢谢',
    options: [
      { id: 'a', label: '老师好', sublabel: 'lǎo shī hǎo' },
      { id: 'b', label: '不客气', sublabel: 'bú kè qi' },
      { id: 'c', label: '再见', sublabel: 'zài jiàn' },
      { id: 'd', label: '你好', sublabel: 'nǐ hǎo' },
    ],
    correctOptionId: 'b',
    explanation: '谢谢 (xiè xie) berarti "terima kasih", sehingga dibalas dengan 不客气 (bú kè qi) yang berarti "sama-sama".',
  },
  {
    id: 'q1-2',
    chapter: 1,
    type: 'meaning',
    prompt: 'Manakah penulisan Hanzi dan Pinyin yang benar untuk angka 24?',
    hanziDisplay: '24',
    audioText: '二十四',
    options: [
      { id: 'a', label: '十四', sublabel: 'shí sì' },
      { id: 'b', label: '四十二', sublabel: 'sì shí èr' },
      { id: 'c', label: '二十四', sublabel: 'èr shí sì' },
      { id: 'd', label: '二四', sublabel: 'èr sì' },
    ],
    correctOptionId: 'c',
    explanation: '24 dibentuk dari 二 (2) + 十 (10) + 四 (4) menjadi 二十四 (èr shí sì).',
  },
  {
    id: 'q1-3',
    chapter: 1,
    type: 'audio',
    prompt: 'Dengarkan pelafalan sapaan berikut. Apa arti ungkapan tersebut?',
    hanziDisplay: '老师再见',
    pinyinHint: 'lǎo shī zài jiàn',
    audioText: '老师再见',
    options: [
      { id: 'a', label: 'Halo Guru' },
      { id: 'b', label: 'Terima kasih Guru' },
      { id: 'c', label: 'Sampai jumpa Guru' },
      { id: 'd', label: 'Sama-sama Guru' },
    ],
    correctOptionId: 'c',
    explanation: '老师 (lǎo shī) berarti guru dan 再见 (zài jiàn) berarti sampai jumpa.',
  },
  {
    id: 'q2-1',
    chapter: 2,
    type: 'meaning',
    prompt: 'Apa arti dari kosakata hobi “听音乐”?',
    hanziDisplay: '听音乐',
    pinyinHint: 'tīng yīn yuè',
    audioText: '听音乐',
    options: [
      { id: 'a', label: 'Menonton film' },
      { id: 'b', label: 'Mendengarkan musik' },
      { id: 'c', label: 'Membaca buku' },
      { id: 'd', label: 'Menggambar' },
    ],
    correctOptionId: 'b',
    explanation: '听 (tīng) berarti mendengarkan, dan 音乐 (yīn yuè) berarti musik.',
  },
  {
    id: 'q2-2',
    chapter: 2,
    type: 'pattern',
    prompt: 'Lengkapi kalimat untuk menyatakan “Hobi saya adalah bermain game”:',
    hanziDisplay: '我的爱好是 ______。',
    pinyinHint: 'Wǒ de ài hào shì ______.',
    audioText: '我的爱好是玩游戏',
    options: [
      { id: 'a', label: '看电影', sublabel: 'kàn diàn yǐng' },
      { id: 'b', label: '唱歌', sublabel: 'chàng gē' },
      { id: 'c', label: '玩游戏', sublabel: 'wán yóu xì' },
      { id: 'd', label: '跳舞', sublabel: 'tiào wǔ' },
    ],
    correctOptionId: 'c',
    explanation: '玩游戏 (wán yóu xì) berarti bermain game. Kalimat lengkapnya: 我的爱好是玩游戏。',
  },
  {
    id: 'q2-3',
    chapter: 2,
    type: 'pattern',
    prompt: 'Bagaimana cara menanyakan “Apa hobimu?” dalam bahasa Mandarin?',
    audioText: '你的爱好是什么？',
    options: [
      { id: 'a', label: '你的爱好是什么？', sublabel: 'Nǐ de ài hào shì shén me?' },
      { id: 'b', label: '你叫什么名字？', sublabel: 'Nǐ jiào shén me míng zi?' },
      { id: 'c', label: '你是哪国人？', sublabel: 'Nǐ shì nǎ guó rén?' },
      { id: 'd', label: '我的爱好是看书。', sublabel: 'Wǒ de ài hào shì kàn shū.' },
    ],
    correctOptionId: 'a',
    explanation: '你的 (milikmu) + 爱好 (hobi) + 是 (adalah) + 什么 (apa) membentuk kalimat tanya “你的爱好是什么？”.',
  },
  {
    id: 'q3-1',
    chapter: 3,
    type: 'meaning',
    prompt: 'Jika seseorang bertanya “你是哪国人？”, bagaimana kamu menjawab “Saya orang Indonesia”?',
    hanziDisplay: '你是哪国人？',
    pinyinHint: 'Nǐ shì nǎ guó rén?',
    audioText: '我是印尼人',
    options: [
      { id: 'a', label: '我是中国人。', sublabel: 'Wǒ shì Zhōng guó rén.' },
      { id: 'b', label: '我是印尼人。', sublabel: 'Wǒ shì Yìn ní rén.' },
      { id: 'c', label: '我十六岁。', sublabel: 'Wǒ shí liù suì.' },
      { id: 'd', label: '我叫印尼。', sublabel: 'Wǒ jiào Yìn ní.' },
    ],
    correctOptionId: 'b',
    explanation: '印尼 (Yìn ní) berarti Indonesia, dan 人 (rén) berarti orang/warga negara.',
  },
  {
    id: 'q3-2',
    chapter: 3,
    type: 'pattern',
    prompt: 'Terjemahkan kalimat “我十六岁。” ke dalam bahasa Indonesia:',
    hanziDisplay: '我十六岁。',
    pinyinHint: 'Wǒ shí liù suì.',
    audioText: '我十六岁',
    options: [
      { id: 'a', label: 'Nama saya enam belas.' },
      { id: 'b', label: 'Saya berumur dua puluh enam tahun.' },
      { id: 'c', label: 'Saya berumur enam belas tahun.' },
      { id: 'd', label: 'Saya kelas enam belas.' },
    ],
    correctOptionId: 'c',
    explanation: '十六 (shí liù) adalah 16, dan 岁 (suì) adalah satuan umur (tahun).',
  },
  {
    id: 'q3-3',
    chapter: 3,
    type: 'meaning',
    prompt: 'Kata mana yang berarti “nama” dalam pola kalimat 你叫什么名字？',
    hanziDisplay: '你叫什么名字？',
    pinyinHint: 'Nǐ jiào shén me míng zi?',
    audioText: '名字',
    options: [
      { id: 'a', label: '叫', sublabel: 'jiào' },
      { id: 'b', label: '什么', sublabel: 'shén me' },
      { id: 'c', label: '名字', sublabel: 'míng zi' },
      { id: 'd', label: '哪国', sublabel: 'nǎ guó' },
    ],
    correctOptionId: 'c',
    explanation: '名字 (míng zi) berarti "nama", sedangkan 叫 (jiào) berarti dipanggil/bernama.',
  },
];
