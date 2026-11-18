import type { Course } from '../../types/curriculum';

export const academicArabicCourse: Course = {
  id: 'academic-arabic',
  slug: 'academic-arabic',
  titleId: 'Bahasa Arab Akademik & Penulisan Esai Formal',
  titleAr: 'الْكِتَابَةُ الْأَكَادِيمِيَّةُ وَبِنَاءُ الْمَقَالِ الرَّصِينِ',
  skill: 'writing',
  level: 'C1',
  durationHours: 6,
  exerciseCount: 8,
  shortDescId:
    'Kuasai konjungsi argumentatif, struktur paragraf ilmiah, dan gaya bahasa kitab/jurnal Arab tingkat lanjut.',
  shortDescAr:
    'أتقن أدوات الربط المنطقية وصياغة الفقرات العلمية الرصينة في الأبحاث العربية.',
  overviewId:
    'Ditujukan untuk mahasiswa pascasarjana, peneliti kitab turats maupun jurnal kontemporer, serta penulis esai Arab tingkat mahir. Membedah pemakaian konektor sebab-akibat, kontras, dan kohesi wacana.',
  overviewAr:
    'مساق متقدم مخصص لطلبة الدراسات العليا والباحثين، يركز على أدوات الربط وتماسك الحجة العلمية.',
  audienceId: 'Pembelajar tingkat C1 ke atas yang menulis makalah atau tesis berbahasa Arab.',
  prerequisitesId: 'Kemampuan Bahasa Arab B2',
  prerequisitesAr: 'إتمام المستوى B2',
  modules: [
    {
      id: 'mod-acad-1',
      titleId: 'Modul 1: Konektor Argumentatif & Kohesi Paragraf',
      titleAr: 'الوحدة ١: الروابط المنطقية وتماسك النص العلمي',
      lessons: [
        {
          id: 'lesson-acad-1',
          titleId: 'Membedakan بَيْنَمَا، عَلَى الرَّغْمِ مِنْ، و مِنْ ثَمَّ',
          titleAr: 'توظيف أدوات التباين والاستنتاج الأكاديمي',
          level: 'C1',
          estimatedMinutes: 25,
          smartWords: [
            {
              id: 'sw-istintaj',
              arabicWithTashkeel: 'اسْتِنْتَاجٌ',
              root: 'ن - ت - ج',
              pattern: 'اسْتِفْعَال',
              level: 'C1',
              indonesianMeaning: 'Kesimpulan / Deduksi ilmiah',
              indonesianNote:
                'Akar ن-ت-ج (hasil -> diserap menjadi "natijah" dalam tradisi pesantren). اسْتِنْتَاجٌ berarti proses menyimpulkan argumen.',
              arabicDefinition: 'مَا يُتَوَصَّلُ إِلَيْهِ مِنَ الْمُقَدِّمَاتِ وَالْأَدِلَّةِ',
              exampleAr: 'يَسْتَنِدُ هَذَا اسْتِنْتَاجٌ عَلَى بَيَانَاتٍ مَيْدَانِيَّةٍ دَقِيقَةٍ.',
              exampleId: 'Kesimpulan ini bersandar pada data lapangan yang akurat.',
            },
            {
              id: 'sw-manhajiyyah',
              arabicWithTashkeel: 'الْمَنْهَجِيَّةُ',
              root: 'ن - ه - ج',
              pattern: 'مَفْعَلِيَّة',
              level: 'C1',
              indonesianMeaning: 'Metodologi (penelitian)',
              indonesianNote:
                'Dari akar ن-ه-ج (jalan terang -> manhaj). Dalam penulisan akademik berarti metodologi ilmiah.',
              arabicDefinition: 'الْأُسْلُوبُ الْعِلْمِيُّ الْمُنَظَّمُ فِي مُعَالَجَةِ قَضِيَّةٍ بَحْثِيَّةٍ',
              exampleAr: 'تَتَّسِمُ الدِّرَاسَةُ بِوَضُوحِ الْمَنْهَجِيَّةُ وَدِقَّةِ الْمَصَادِرِ.',
              exampleId: 'Studi ini ditandai oleh kejelasan metodologi dan ketelitian sumber.',
            },
          ],
          blocks: [
            {
              id: 'b-acad-1',
              type: 'heading',
              arabic: 'بِنَاءُ الْحُجَّةِ الْعِلْمِيَّةِ',
              indonesian: 'Menyusun Argumen Ilmiah yang Kohesif',
            },
            {
              id: 'b-acad-2',
              type: 'paragraph',
              arabic:
                'تَتَطَلَّبُ الْكِتَابَةُ الْأَكَادِيمِيَّةُ وُضُوحَ الْمَنْهَجِيَّةُ وَدِقَّةَ الرَّبْطِ بَيْنَ الْمُقَدِّمَةِ وَكُلِّ اسْتِنْتَاجٌ جَدِيدٍ لِيَقْتَنِعَ الْقَارِئُ بِسَلَامَةِ الطَّرْحِ.',
              indonesian:
                'Penulisan akademik menuntut kejelasan metodologi (الْمَنْهَجِيَّةُ) serta ketelitian penghubungan antara premis dan setiap kesimpulan (اسْتِنْتَاجٌ) agar pembaca yakin terhadap validitas gagasan.',
            },
          ],
          exercises: [
            {
              id: 'ex-acad-1',
              type: 'multiple-choice',
              promptId: 'Kata mana yang paling tepat untuk istilah "Metodologi penelitian" dalam karya ilmiah Arab?',
              promptAr: 'ما المصطلح الأدق لمعنى «Metodologi» في البحث العلمي؟',
              options: ['الْمَنْهَجِيَّةُ', 'الْبَوَّابَةُ', 'حِوَارٌ'],
              correctAnswer: 'الْمَنْهَجِيَّةُ',
              explanationId: 'الْمَنْهَجِيَّةُ (Al-Manhajiyyah) adalah padanan standar untuk metodologi.',
            },
          ],
        },
      ],
    },
  ],
  materials: [
    {
      id: 'mat-acad-1',
      titleId: 'Panduan Konektor Wacana Ilmiah C1–C2',
      titleAr: 'دليل أدوات الربط في الأبحاث الأكاديمية',
      category: 'grammar-table',
      summaryId: 'Daftar penghubung antar-paragraf untuk skripsi, tesis, dan makalah Arab.',
      previewContent:
        'عَلَى الرَّغْمِ مِنْ ذَلِكَ (Meskipun demikian) · مِنْ ثَمَّ (Oleh karena itu) · فَضْلًا عَنْ (Di samping itu)',
    },
  ],
};
