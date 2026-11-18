import type { Course } from '../../types/curriculum';

export const dailyConversationCourse: Course = {
  id: 'daily-conversation',
  slug: 'daily-conversation',
  titleId: 'Percakapan Harian, Perjalanan & Studi (Fusha Alami)',
  titleAr: 'الْمُحَادَثَةُ الْيَوْمِيَّةُ وَالسَّفَرُ وَالدِّرَاسَةُ',
  skill: 'speaking',
  level: 'B2',
  durationHours: 4,
  exerciseCount: 5,
  shortDescId:
    'Berlatih menyapa, berdiskusi di kampus, dan berkomunikasi saat bepergian di negara Arab dengan ungkapan Fusha yang luwes dan alami.',
  shortDescAr:
    'تدرّب على التحية والحوار الطبيعي في السفر والجامعة بعبارات فصيحة سليمة.',
  overviewId:
    'Bahasa Arab Fusha bukan sekadar bahasa buku—ia digunakan di kampus, konferensi, bandara, dan lintas negara Arab. Kursus ini membekali Anda ungkapan transaksional dan sosial yang terdengar alami tanpa kaku.',
  overviewAr:
    'الفصحى المعاصرة لغة حية في الجامعات والمطارات ووسائل الإعلام. يتضمن هذا المساق عبارات التواصل اليومي بأسلوب طبيعي.',
  audienceId: 'Pembelajar B2 yang bersiap studi, umrah/perjalanan, atau diskusi formal berbahasa Arab.',
  prerequisitesId: 'Kosakata & mendengar tingkat B1',
  prerequisitesAr: 'إتمام المستوى B1 في الاستماع والمفردات',
  modules: [
    {
      id: 'mod-speak-1',
      titleId: 'Modul 1: Ungkapan Perjalanan & Perkenalan Kampus',
      titleAr: 'الوحدة ١: عبارات السفر والتعارف الجامعي',
      lessons: [
        {
          id: 'lesson-speak-1',
          titleId: 'Meminta Bantuan dengan Sopan & Menjawab Pertanyaan',
          titleAr: 'طلب المساعدة بلطف والرد الطبيعي',
          level: 'B2',
          estimatedMinutes: 20,
          smartWords: [
            {
              id: 'sw-law-samaht',
              arabicWithTashkeel: 'تَفَضَّلْ',
              root: 'ف - ض - ل',
              pattern: 'تَفَعَّلْ',
              level: 'A2',
              indonesianMeaning: 'Silakan',
              indonesianNote:
                'Ungkapan kesopanan paling penting dalam budaya Arab: dipakai saat mempersilakan duduk, berbicara, atau menerima barang.',
              arabicDefinition: 'عِبَارَةُ تَرْحِيبٍ وَسَمَاحٍ بِالْبَدْءِ أَوِ الدُّخُولِ',
              exampleAr: 'تَفَضَّلْ بِالْجُلُوسِ، كَيْفَ يُمْكِنُنِي مُسَاعَدَتُكَ؟',
              exampleId: 'Silakan duduk, bagaimana saya bisa membantu Anda?',
            },
            {
              id: 'sw-bawaabah',
              arabicWithTashkeel: 'الْبَوَّابَةُ',
              root: 'ب - و - ب',
              pattern: 'فَعَّالَة',
              level: 'B1',
              indonesianMeaning: 'Gerbang / Gate bandara',
              indonesianNote:
                'Akar ب-و-ب (pintu/bab -> diserap ke Indonesia sebagai "bab" buku). الْبَوَّابَةُ berarti gerbang besar atau gate keberangkatan.',
              arabicDefinition: 'الْمَدْخَلُ الرَّئِيسِيُّ فِي الْمَطَارِ أَوِ الْجَامِعَةِ',
              exampleAr: 'أَيْنَ الْبَوَّابَةُ الرَّقْمُ خَمْسَةٌ لِرِحْلَةِ جَاكَرْتَا؟',
              exampleId: 'Di mana gerbang nomor lima untuk penerbangan Jakarta?',
            },
          ],
          blocks: [
            {
              id: 'b-spk-1',
              type: 'heading',
              arabic: 'حِوَارٌ فِي الْمَطَارِ',
              indonesian: 'Dialog Praktis di Bandara',
            },
            {
              id: 'b-spk-2',
              type: 'paragraph',
              arabic:
                'الْمُسَافِرُ: عَفْوًا يَا أَخِي، أَيْنَ الْبَوَّابَةُ الْخَاصَّةُ بِالطَّائِرَةِ الْمُتَّجِهَةِ إِلَى جَاكَرْتَا؟ الْمُوَظَّفُ: تَفَضَّلْ مِنْ هُنَا، اتَّجِهْ يَمِينًا بَعْدَ قَاعَةِ الِانْتِظَارِ.',
              indonesian:
                'Penumpang: Permisi saudaraku, di mana gerbang khusus untuk pesawat menuju Jakarta? Petugas: Silakan lewat sini, belok kanan setelah ruang tunggu.',
            },
          ],
          exercises: [
            {
              id: 'ex-spk-1',
              type: 'speaking',
              promptId: 'Rekam suara Anda mengucapkan kalimat sapaan dan pertanyaan arah di bandara dengan intonasi jelas:',
              promptAr: 'سجّل صوتك وأنت تنطق هذه الجملة بوضوح:',
              sentenceWithBlankAr: 'عَفْوًا، أَيْنَ الْبَوَّابَةُ الرَّقْمُ خَمْسَةٌ؟ تَفَضَّلْ بِالتَّوْضِيحِ.',
              correctAnswer: 'عَفْوًا، أَيْنَ الْبَوَّابَةُ الرَّقْمُ خَمْسَةٌ؟ تَفَضَّلْ بِالتَّوْضِيحِ.',
              explanationId:
                'Latih jeda singkat setelah عَفْوًا (Permisi) dan tekan pelafalan huruf ق dan ض dengan jelas.',
            },
          ],
        },
      ],
    },
  ],
  materials: [
    {
      id: 'mat-spk-1',
      titleId: 'Buku Saku 30 Ungkapan Sopan Santun Arab Sehari-hari',
      titleAr: 'دليل ٣٠ عبارة للتواصل المهذب اليومي',
      category: 'pdf-vocab',
      summaryId: 'Koleksi frasa langsung pakai untuk bandara, kampus, hotel, dan perkenalan.',
      previewContent:
        'تَفَضَّلْ (Silakan) · عَفْوًا (Permisi/Maaf) · لَوْ سَمَحْتَ (Jika berkenan) · جَزَاكَ اللَّهُ خَيْرًا (Terima kasih)',
    },
  ],
};
