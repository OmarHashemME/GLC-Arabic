import type { Course } from '../../types/curriculum';

export const sarfRootPatternsCourse: Course = {
  id: 'sarf-root-patterns',
  slug: 'sarf-root-patterns',
  titleId: 'Akar Kata (الجذر) & Pola Sharaf (الأوزان)',
  titleAr: 'الْجُذُورُ الثُّلَاثِيَّةُ وَالْأَوْزَانُ الصَّرْفِيَّةُ',
  skill: 'grammar',
  level: 'A2',
  durationHours: 4,
  exerciseCount: 6,
  shortDescId:
    'Pahami mesin pembentuk kata bahasa Arab (Ilmu Sharaf) sehingga dari satu akar 3 huruf Anda bisa menebak puluhan kata turunannya.',
  shortDescAr:
    'افهم نظام الجذر والوزن في العربية لتتضاعف حصيلتك اللغوية بذكاء.',
  overviewId:
    'Keunggulan terbesar bahasa Arab adalah sistem akar tiga huruf (Tsulatsi). Kursus ini menjelaskan bagaimana huruf-huruf dasar ك-ت-ب atau ع-ل-م berubah menjadi pelaku, objek, hingga nama tempat dengan pola yang konsisten.',
  overviewAr:
    'يمتاز الصرف العربي بنظام دقيق يحوّل الجذر الثلاثي إلى اسم فاعل ومفعول ومكان وفق أوزان ثابتة.',
  audienceId: 'Pembelajar A2 yang ingin berhenti menghafal kata secara terpisah.',
  prerequisitesId: 'Menguasai huruf hijaiyah & kosakata A1',
  prerequisitesAr: 'معرفة الحروف ومفردات A1',
  modules: [
    {
      id: 'mod-sarf-1',
      titleId: 'Modul 1: Membongkar Akar 3 Huruf & Wazan Tempat/Pelaku',
      titleAr: 'الوحدة ١: الجذر واسم الفاعل واسم المكان',
      lessons: [
        {
          id: 'lesson-sarf-1',
          titleId: 'Pola فَاعِل (Pelaku) dan مَفْعَل (Tempat)',
          titleAr: 'صياغة اسم الفاعل واسم المكان',
          level: 'A2',
          estimatedMinutes: 16,
          smartWords: [
            {
              id: 'sw-katib',
              arabicWithTashkeel: 'كَاتِبٌ',
              root: 'ك - ت - ب',
              pattern: 'فَاعِل',
              level: 'A1',
              indonesianMeaning: 'Penulis / Juru tulis',
              indonesianNote:
                'Pola فَاعِل selalu menunjuk pada pelaku pekerjaan. Dari akar ك-ت-ب (menulis) -> كَاتِب (penulis).',
              arabicDefinition: 'مَنْ يَقُومُ بِالْكِتَابَةِ وَالتَّأْلِيفِ',
              exampleAr: 'أَخِي كَاتِبٌ مَعْرُوفٌ فِي الْمَجَلَّةِ.',
              exampleId: 'Kakak saya seorang penulis terkenal di majalah.',
            },
            {
              id: 'sw-maktab',
              arabicWithTashkeel: 'مَكْتَبٌ',
              root: 'ك - ت - ب',
              pattern: 'مَفْعَل',
              level: 'A1',
              indonesianMeaning: 'Meja kerja / Kantor',
              indonesianNote:
                'Pola مَفْعَل menunjuk pada tempat. Diserap ke bahasa Indonesia menjadi "maktab".',
              arabicDefinition: 'مَكَانُ الْعَمَلِ الْإِدَارِيِّ أَوِ الطَّاوِلَةُ الَّتِي نَكْتُبُ عَلَيْهَا',
              exampleAr: 'الْحَاسُوبُ فَوْقَ مَكْتَبٌ خَشَبِيٌّ.',
              exampleId: 'Komputer berada di atas meja kayu.',
            },
            {
              id: 'sw-alalim',
              arabicWithTashkeel: 'عَالِمٌ',
              root: 'ع - ل - م',
              pattern: 'فَاعِل',
              level: 'A2',
              indonesianMeaning: 'Ilmuwan / Orang berilmu',
              indonesianNote:
                'Diserap menjadi "alim / ulama" dalam bahasa Indonesia. Mengikuti pola pelaku فَاعِل.',
              arabicDefinition: 'الْمُتَمَكِّنُ مِنَ الْعِلْمِ وَالْبَحْثِ',
              exampleAr: 'حَاضَرَ عَالِمٌ إِنْدُونِيسِيٌّ فِي الْمُؤْتَمَرِ.',
              exampleId: 'Seorang ilmuwan Indonesia berceramah di konferensi.',
            },
          ],
          blocks: [
            {
              id: 'b-sarf-1',
              type: 'heading',
              arabic: 'قَاعِدَةُ الْجَذْرِ وَالْوَزْنِ',
              indonesian: 'Rumus Akar (الجذر) + Cetakan Pola (الوزن)',
            },
            {
              id: 'b-sarf-2',
              type: 'paragraph',
              arabic:
                'إِذَا عَرَفْتَ الْجَذْرَ ك - ت - ب فَسَتَفْهَمُ بِسُهُولَةٍ أَنَّ كَاتِبٌ هُوَ الشَّخْصُ الَّذِي يَكْتُبُ، وَأَنَّ مَكْتَبٌ هُوَ مَكَانُ الْكِتَابَةِ، مِثْلَمَا نَشْتَقُّ عَالِمٌ مِنَ الْعِلْمِ.',
              indonesian:
                'Jika Anda mengenal akar ك-ت-ب (tulis), Anda langsung memahami bahwa كَاتِبٌ (pola فَاعِل) adalah pelakunya (penulis), dan مَكْتَبٌ (pola مَفْعَل) adalah tempatnya (meja/kantor), persis seperti عَالِمٌ yang diturunkan dari akar ع-ل-م.',
            },
          ],
          exercises: [
            {
              id: 'ex-sarf-1',
              type: 'multiple-choice',
              promptId: 'Jika جَلَسَ (j-l-s) berarti duduk, manakah kata yang berarti "tempat duduk / majelis" (pola مَفْعِل)?',
              promptAr: 'ما اسم المكان من الفعل «جَلَسَ»؟',
              options: ['جَالِسٌ', 'مَجْلِسٌ', 'جُلُوسٌ'],
              correctAnswer: 'مَجْلِسٌ',
              explanationId:
                'مَجْلِسٌ (Majlis) mengikuti pola tempat مَفْعِل, sama seperti kata serapan "majelis" di Indonesia.',
            },
          ],
        },
      ],
    },
  ],
  materials: [
    {
      id: 'mat-sarf-1',
      titleId: 'Tabel Ringkas 6 Wazan Sharaf Terpopuler',
      titleAr: 'جدول الأوزان الصرفية الستة الأكثر شيوعًا',
      category: 'grammar-table',
      summaryId: 'Peta visual perubahan akar kata menjadi pelaku, objek, tempat, dan kata benda.',
      previewContent:
        'فَعَلَ (Kata kerja) · فَاعِل (Pelaku) · مَفْعُول (Objek) · مَفْعَل (Tempat) · تَفَاعُل (Saling) · مُفَاعَلَة (Interaksi)',
    },
  ],
};
