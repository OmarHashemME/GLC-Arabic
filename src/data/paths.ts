import type { LearningPath } from '../types/curriculum';

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'path-arabic-foundations',
    titleId: 'Fondasi Bahasa Arab (أساسيات العربية)',
    titleAr: 'مَسَارُ أَسَاسِيَّاتِ الْعَرَبِيَّةِ',
    descriptionId:
      'Bangun pijakan kuat mulai dari kosakata serapan Arab–Indonesia hingga sistem akar kata 3 huruf (Sharaf) untuk memahami pola kata dengan cepat.',
    descriptionAr:
      'ابنِ قاعدة متينة تبدأ بالمفردات المشتركة وتنتهي بفهم الجذور الثلاثية والأوزان الصرفية.',
    targetLevel: 'A1 → A2',
    courseIds: ['arabic-indonesian-cognates', 'sarf-root-patterns'],
  },
  {
    id: 'path-daily-communication',
    titleId: 'Percakapan Sehari-hari (العربية للتواصل)',
    titleAr: 'مَسَارُ الْعَرَبِيَّةِ لِلتَّوَاصُلِ الْيَوْمِيِّ',
    descriptionId:
      'Latih kemampuan menyimak inti percakapan, membaca media modern, dan berbicara dengan percaya diri saat studi atau perjalanan.',
    descriptionAr:
      'طوّر مهارات الاستماع والقراءة الصحفية والمحادثة اليومية بثقة وطلاقة في السفر والدراسة.',
    targetLevel: 'B1 → B2',
    courseIds: [
      'listening-for-gist',
      'reading-news-stories',
      'daily-conversation',
    ],
  },
  {
    id: 'path-academic-kitab',
    titleId: 'Bahasa Arab Akademik & Kitab (الإتقان الأكاديمي)',
    titleAr: 'مَسَارُ الْإِتْقَانِ الْأَكَادِيمِيِّ وَالْكُتُبِ',
    descriptionId:
      'Jalur lengkap dari analisis teks berita menuju penulisan makalah formal, konektor logika, dan literatur akademik berbahasa Arab.',
    descriptionAr:
      'مسار متكامل ينقلك من فهم النصوص المعاصرة إلى صياغة الأبحاث الأكاديمية بلغة رصينة.',
    targetLevel: 'B1 → C1',
    courseIds: [
      'reading-news-stories',
      'daily-conversation',
      'academic-arabic',
    ],
  },
];
