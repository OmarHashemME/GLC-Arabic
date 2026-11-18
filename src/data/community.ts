import type { CommunityPost } from '../types/curriculum';

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    category: 'Vocabulary & Roots',
    title: 'Ternyata banyak kata Indonesia yang bergeser makna dari Arab aslinya!',
    arabicSnippet: 'حَكِيمٌ ≠ قَاضٍ · مَكْتَبَةٌ ≠ كَانْتُور',
    author: 'Rizky Pratama',
    authorLevel: 'A2',
    createdAt: '2 jam lalu',
    body: 'Setelah ikut modul kata serapan A1, baru sadar kata "hakim" di kita berasal dari حَكِيم (bijaksana), sedangkan hakim pengadilan di Arab itu قَاضٍ. Ada contoh false friend lain yang sering bikin bingung?',
    replies: [
      {
        id: 'rep-1',
        author: 'Nadia Azzahra',
        authorLevel: 'B2',
        createdAt: '1 jam lalu',
        body: 'Salah satu yang paling sering: kata "hadir" (حَاضِر) vs "hadirat/muhadharah" (مُحَاضَرَة = kuliah/ceramah)! Juga kata "kabar" (خَبَر) yang dalam grammar Arab juga berarti predikat mubtada.',
      },
    ],
  },
  {
    id: 'post-2',
    category: 'Grammar Q&A',
    title: 'Tips membedakan wazan فَاعِل (pelaku) dan مَفْعُول (objek) saat membaca tanpa harakat?',
    arabicSnippet: 'كَاتِبٌ vs مَكْتُوبٌ',
    author: 'Ahmad Fauzi',
    authorLevel: 'B1',
    createdAt: '1 hari lalu',
    body: 'Saya mulai latihan mematikan tombol التشكيل di pelajaran B1. Bagaimana cara cepat mengenali pola pelaku dan objek kalau teks berita Arab gundul?',
    replies: [
      {
        id: 'rep-2',
        author: 'Ustadz Farhan (Mentor)',
        authorLevel: 'C1',
        createdAt: '18 jam lalu',
        body: 'Lihat huruf tambahannya! Pola فَاعِل selalu menyisipkan Alif (ا) setelah huruf akar pertama, sedangkan مَفْعُول diawali مَـ dan menyisipkan و sebelum huruf akar terakhir.',
      },
    ],
  },
  {
    id: 'post-3',
    category: 'Study Tips',
    title: 'Jadwal 20 menit sehari memakai mode Immersion untuk mahasiswa',
    author: 'Siti Nurhaliza',
    authorLevel: 'B1',
    createdAt: '3 hari lalu',
    body: 'Biasanya saya baca artikel dulu di mode Bilingual, lalu esok paginya baca ulang artikel yang sama di mode Immersion sambil matikan Tashkeel. Sangat membantu!',
    replies: [],
  },
];
