import type { Course } from '../../types/curriculum';

export const readingNewsStoriesCourse: Course = {
  id: 'reading-news-stories',
  slug: 'reading-news-stories',
  titleId: 'Membaca Berita & Kisah Modern (Skimming & Scanning)',
  titleAr: 'قِرَاءَةُ الْأَخْبَارِ وَالْقِصَصِ الْحَدِيثَةِ',
  skill: 'reading',
  level: 'B1',
  durationHours: 3.5,
  exerciseCount: 5,
  shortDescId:
    'Kuasai teknik membaca cepat teks media Arab modern dan menemukan informasi kunci tanpa membuka kamus setiap detik.',
  shortDescAr:
    'أتقن مهارات القراءة السريعة في الصحافة العربية واستخرج المعلومات الأساسية بذكاء.',
  overviewId:
    'Teks berita dan artikel Arab modern memiliki struktur kalimat yang sangat terprediksi (pola Jumlah Fi‘liyyah pembuka berita). Kursus ini melatih teknik skimming judul dan scanning angka, nama tempat, serta kata kerja utama.',
  overviewAr:
    'تعتمد الأخبار العربية الحديثة على تراكيب واضحة ومتكررة. يدربك هذا المساق على القراءة التصفحية والبحث السريع عن الحقائق.',
  audienceId: 'Pembelajar B1 yang ingin membaca berita Arab dari media internasional dan artikel budaya.',
  prerequisitesId: 'Kemampuan membaca huruf & dasar grammar A2',
  prerequisitesAr: 'إتقان القراءة الأساسية ومبادئ النحو A2',
  modules: [
    {
      id: 'mod-read-1',
      titleId: 'Modul 1: Anatomi Berita Bahasa Arab',
      titleAr: 'الوحدة ١: بنية الخبر الصحفي',
      lessons: [
        {
          id: 'lesson-read-1',
          titleId: 'Teknik Skimming & Scanning pada Artikel Berita',
          titleAr: 'مهارة المسح السريع في الأخبار',
          level: 'B1',
          estimatedMinutes: 20,
          smartWords: [
            {
              id: 'sw-iftataha',
              arabicWithTashkeel: 'افْتَتَحَ',
              root: 'ف - ت - ح',
              pattern: 'افْتَعَلَ',
              level: 'B1',
              indonesianMeaning: 'Membuka / Meresmikan',
              indonesianNote:
                'Akar ف-ت-ح melahirkan kata "Al-Fatihah" (pembuka). Bentuk افْتَتَحَ sangat sering dipakai di berita peresmian.',
              arabicDefinition: 'بَدَأَ رَسْمِيًّا أَوْ دَشَّنَ مَشْرُوعًا جَدِيدًا',
              exampleAr: 'افْتَتَحَ الْوَزِيرُ مَعْرِضَ الْكِتَابِ فِي جَاكَرْتَا.',
              exampleId: 'Menteri meresmikan pameran buku di Jakarta.',
            },
            {
              id: 'sw-maarid',
              arabicWithTashkeel: 'مَعْرِضَ',
              root: 'ع - ر - ض',
              pattern: 'مَفْعِل',
              level: 'B1',
              indonesianMeaning: 'Pameran / Ekshibisi',
              indonesianNote:
                'Tempat memajang sesuatu (dari عَرَضَ = memamerkan). مَعْرِضُ الْكِتَابِ = pameran buku.',
              arabicDefinition: 'مَكَانٌ تُعْرَضُ فِيهِ الْكُتُبُ أَوِ الْمُنْتَجَاتُ لِلْجُمْهُورِ',
              exampleAr: 'يَزُورُ آلَافُ الْقُرَّاءِ مَعْرِضَ الْكِتَابِ سَنَوِيًّا.',
              exampleId: 'Ribuan pembaca mengunjungi pameran buku setiap tahun.',
            },
            {
              id: 'sw-taawun',
              arabicWithTashkeel: 'التَّعَاوُنُ',
              root: 'ع - و - ن',
              pattern: 'تَفَاعُل',
              level: 'B2',
              indonesianMeaning: 'Kerja sama / Kolaborasi',
              indonesianNote:
                'Wazan تَفَاعُل selalu bermakna saling/timbal balik. Di Indonesia berakar sama dengan kata "ta‘awun".',
              arabicDefinition: 'الْعَمَلُ الْمُشْتَرَكُ بَيْنَ طَرَفَيْنِ لِتَحْقِيقِ هَدَفٍ',
              exampleAr: 'يَهْدِفُ اللِّقَاءُ إِلَى تَعْزِيزِ التَّعَاوُنُ الثَّقَافِيِّ.',
              exampleId: 'Pertemuan itu bertujuan memperkuat kerja sama budaya.',
            },
          ],
          blocks: [
            {
              id: 'b-read-1',
              type: 'heading',
              arabic: 'نَمُوذَجُ خَبَرٍ ثَقَافِيٍّ',
              indonesian: 'Membaca Contoh Berita Budaya',
            },
            {
              id: 'b-read-2',
              type: 'paragraph',
              arabic:
                'افْتَتَحَ وَزِيرُ الثَّقَافَةِ أَمْسِ مَعْرِضَ الْكِتَابِ الدَّوْلِيَّ بِمُشَارَكَةِ عِشْرِينَ دَوْلَةً. وَيَهْدِفُ هَذَا الْحَدَثُ إِلَى تَشْجِيعِ الْقِرَاءَةِ وَتَعْزِيزِ التَّعَاوُنُ بَيْنَ النَّاشِرِينَ فِي آسْيَا وَالْعَالَمِ الْعَرَبِيِّ.',
              indonesian:
                'Menteri Kebudayaan kemarin meresmikan pameran buku internasional dengan partisipasi 20 negara. Acara ini bertujuan mendorong minat baca dan memperkuat kerja sama antar penerbit di Asia dan dunia Arab.',
            },
          ],
          exercises: [
            {
              id: 'ex-read-1',
              type: 'multiple-choice',
              promptId: 'Berapa negara yang ikut berpartisipasi dalam pameran buku menurut berita di atas?',
              promptAr: 'كم دولة شاركت في معرض الكتاب؟',
              options: ['١٠ دول (10 negara)', '٢٠ دولة (20 negara)', '٣٠ دولة (30 negara)'],
              correctAnswer: '٢٠ دولة (20 negara)',
              explanationId: 'Frasa بِمُشَارَكَةِ عِشْرِينَ دَوْلَةً berarti dengan partisipasi dua puluh negara.',
            },
          ],
        },
      ],
    },
  ],
  materials: [
    {
      id: 'mat-read-1',
      titleId: 'Pola Pembuka Berita Arab (Kata Kerja Jurnalistik)',
      titleAr: 'أشهر الأفعال الصحفية في الإعلام العربي',
      category: 'pdf-vocab',
      summaryId: '25 kata kerja paling sering muncul di headline berita berbahasa Arab.',
      previewContent:
        'افْتَتَحَ (meresmikan) · أَعْلَنَ (mengumumkan) · وَقَّعَ (menandatangani) · أَكَّدَ (menegaskan) · شَارَكَ (berpartisipasi)',
    },
  ],
};
