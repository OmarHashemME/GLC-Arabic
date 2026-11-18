import type { Course } from '../../types/curriculum';

export const listeningForGistCourse: Course = {
  id: 'listening-for-gist',
  slug: 'listening-for-gist',
  titleId: 'Menyimak Inti Pembicaraan (Listening for Gist)',
  titleAr: 'الِاسْتِمَاعُ لِلْفِكْرَةِ الْعَامَّةِ',
  skill: 'listening',
  level: 'B1',
  durationHours: 3,
  exerciseCount: 4,
  featured: true,
  shortDescId:
    'Latih telinga Anda menangkap gagasan utama dialog dan siaran berita berbahasa Arab tanpa panik menerjemahkan kata demi kata.',
  shortDescAr:
    'درّب أذنك على التقاط الفكرة الرئيسية في الحوارات والأخبار العربية دون ترجمة حرفية.',
  overviewId:
    'Banyak pembelajar tingkat menengah berhenti memahami audio Arab karena terpaku pada satu kata asing. Di kursus ini Anda belajar strategi mendengarkan aktif: mengidentifikasi penanya, kata kunci kerja, dan nada pembicara.',
  overviewAr:
    'يتوقف كثير من المتعلمين عن فهم الصوتيات العربية عندما تصادفهم كلمة غير مألوفة. يتناول هذا المساق استراتيجيات الاستماع الذكي للوصول إلى الفكرة العامة.',
  audienceId: 'Pembelajar tingkat B1 yang ingin memahami percakapan dan podcast Arab secara utuh.',
  prerequisitesId: 'Dasar kosakata A2',
  prerequisitesAr: 'مفردات المستوى A2',
  modules: [
    {
      id: 'mod-list-1',
      titleId: 'Modul 1: Strategi Menangkap Inti Audio Arab',
      titleAr: 'الوحدة ١: أنواع الاستماع والفكرة العامة',
      lessons: [
        {
          id: 'lesson-list-1',
          titleId: 'Menyimak untuk Gagasan Utama',
          titleAr: 'الِاسْتِمَاعُ لِلْفِكْرَةِ الْعَامَّةِ',
          level: 'B1',
          estimatedMinutes: 18,
          smartWords: [
            {
              id: 'sw-fikrah',
              arabicWithTashkeel: 'الْفِكْرَةُ',
              root: 'ف - ك - ر',
              pattern: 'فِعْلَة',
              level: 'A2',
              indonesianMeaning: 'Gagasan / Ide / Pikiran',
              indonesianNote:
                'Menjadi kata "pikir / pikiran" dalam Bahasa Indonesia. Dalam istilah menyimak, الْفِكْرَةُ الْعَامَّةُ berarti gagasan utama.',
              arabicDefinition: 'الْمَعْنَى الرَّئِيسِيُّ الَّذِي يَدُورُ حَوْلَهُ الْكَلَامُ',
              exampleAr: 'مَا الْفِكْرَةُ الْعَامَّةُ لِهَذَا الْحِوَارِ الْإِذَاعِيِّ؟',
              exampleId: 'Apa gagasan utama dari dialog radio ini?',
            },
            {
              id: 'sw-hiwar',
              arabicWithTashkeel: 'حِوَارٌ',
              root: 'ح - و - ر',
              pattern: 'فِعَال',
              level: 'B1',
              indonesianMeaning: 'Dialog / Percakapan dua arah',
              indonesianNote:
                'Sering muncul pada berita dan modul sekolah Arab. Berbeda dari خِطَابٌ (pidato satu arah).',
              arabicDefinition: 'مُحَادَثَةٌ بَيْنَ شَخْصَيْنِ أَوْ أَكْثَرَ',
              exampleAr: 'اسْتَمَعْنَا إِلَى حِوَارٍ مُفِيدٍ حَوْلَ السَّفَرِ.',
              exampleId: 'Kami mendengarkan dialog yang bermanfaat tentang perjalanan.',
            },
            {
              id: 'sw-siyaq',
              arabicWithTashkeel: 'السِّيَاقُ',
              root: 'س - و - ق',
              pattern: 'فِعَال',
              level: 'B2',
              indonesianMeaning: 'Konteks kalimat / pembicaraan',
              indonesianNote:
                'Kunci utama memahami bahasa Arab tanpa kamus: menebak makna dari السِّيَاقُ (konteks).',
              arabicDefinition: 'الْقَرِينَةُ الَّتِي تُوَضِّحُ مَعْنَى الْكَلِمَةِ فِي الْجُمْلَةِ',
              exampleAr: 'افْهَمِ الْكَلِمَةَ الْجَدِيدَةَ مِنْ خِلَالِ السِّيَاقِ.',
              exampleId: 'Pahamilah kata baru tersebut melalui konteksnya.',
            },
            {
              id: 'sw-istima',
              arabicWithTashkeel: 'الِاسْتِمَاعُ',
              root: 'س - م - ع',
              pattern: 'افْتِعَال',
              level: 'B1',
              indonesianMeaning: 'Menyimak / Mendengarkan dengan saksama',
              indonesianNote:
                'Wazan افْتِعَال menunjukkan kesengajaan dan fokus. Berbeda dengan سَمَاع (sekadar terdengar).',
              arabicDefinition: 'الْإِصْغَاءُ بِانْتِبَاهٍ إِلَى مَا يُقَالُ',
              exampleAr: 'الِاسْتِمَاعُ الْيَوْمِيُّ يُحَسِّنُ النُّطْقَ بِسُرْعَةٍ.',
              exampleId: 'Menyimak setiap hari mempercepat perbaikan pelafalan.',
            },
          ],
          blocks: [
            {
              id: 'b-list-1',
              type: 'heading',
              arabic: 'لِمَاذَا نَسْتَمِعُ لِلْفِكْرَةِ الْعَامَّةِ؟',
              indonesian: 'Mengapa Fokus pada Inti Pembicaraan?',
            },
            {
              id: 'b-list-2',
              type: 'paragraph',
              arabic:
                'هَلْ حَدَثَ أَنْ ضَاعَتْ مِنْكَ كَلِمَةٌ وَاحِدَةٌ أَثْنَاءَ الِاسْتِمَاعُ إِلَى حِوَارٌ عَرَبِيٍّ فَتَوَقَّفْتَ عَنْ مُتَابَعَةِ بَقِيَّةِ الْجُمْلَةِ؟ هَذَا خَطَأٌ شَائِعٌ. لِعِلَاجِهِ، رَكِّزْ عَلَى الْفِكْرَةُ الْعَامَّةُ وَاعْتَمِدْ عَلَى السِّيَاقُ.',
              indonesian:
                'Pernahkah Anda kehilangan satu kata saat menyimak dialog berbahasa Arab lalu langsung berhenti memahami sisa kalimatnya? Itu kebiasaan yang umum terjadi. Untuk mengatasinya, fokuslah pada gagasan utama (الْفِكْرَةُ الْعَامَّةُ) dan manfaatkan konteks (السِّيَاقُ).',
            },
            {
              id: 'b-list-3',
              type: 'bullets',
              arabicItems: [
                'مَنْ يَتَحَدَّثُ فِي الْحِوَارِ؟',
                'مَا الْمَوْضُوعُ الْعَامُّ: السَّفَرُ، التَّعْلِيمُ، أَمِ الْعَمَلُ؟',
                'هَلِ الْمُتَحَدِّثُ سَعِيدٌ أَمْ قَلِقٌ؟',
              ],
              indonesian: 'Saat menyimak audio baru, ajukan tiga pertanyaan cepat ini:',
              indonesianItems: [
                'Siapa yang sedang berbicara dalam dialog?',
                'Apa topik umumnya: perjalanan, pendidikan, atau pekerjaan?',
                'Apakah nada pembicara terdengar gembira, netral, atau cemas?',
              ],
            },
          ],
          exercises: [
            {
              id: 'ex-list-1',
              type: 'listening',
              promptId: 'Putar audio Arab di bawah ini, lalu pilih topik utama yang dibicarakan.',
              promptAr: 'استمع إلى المقطع الصوتي ثم اختر الفكرة العامة:',
              audioScriptAr:
                'مَرْحَبًا يَا صَدِيقِي، سَأُسَافِرُ غَدًا إِلَى جَاكَرْتَا بِالْقِطَارِ لِحُضُورِ مُؤْتَمَرٍ عِلْمِيٍّ فِي الْجَامِعَةِ.',
              options: [
                'Perjalanan ke Jakarta untuk menghadiri konferensi di universitas',
                'Membeli bahan masakan di pasar tradisional',
                'Menonton pertandingan sepak bola di stadion',
              ],
              correctAnswer: 'Perjalanan ke Jakarta untuk menghadiri konferensi di universitas',
              explanationId:
                'Kata kunci yang terdengar adalah سَأُسَافِرُ (akan bepergian), بِالْقِطَارِ (dengan kereta), dan مُؤْتَمَرٍ عِلْمِيٍّ (konferensi ilmiah).',
            },
            {
              id: 'ex-list-2',
              type: 'multiple-choice',
              promptId: 'Apa istilah Bahasa Arab untuk "Konteks kalimat"?',
              promptAr: 'ما المصطلح العربي لكلمة «Konteks»؟',
              options: ['الْفِكْرَةُ', 'السِّيَاقُ', 'حِوَارٌ', 'الْمَكْتَبَةُ'],
              correctAnswer: 'السِّيَاقُ',
              explanationId: 'السِّيَاقُ (As-Siyāq) berarti konteks pembicaraan atau kalimat.',
            },
          ],
        },
      ],
    },
  ],
  materials: [
    {
      id: 'mat-list-1',
      titleId: 'Transkrip Audio & Kata Kunci Berita Arab',
      titleAr: 'النصوص الصوتية وكلمات الأخبار المفتاحية',
      category: 'audio-transcript',
      summaryId: 'Naskah audio berharakat lengkap untuk latihan mendengarkan berulang.',
      previewContent:
        'Transkrip Latihan 1:\nمَرْحَبًا يَا صَدِيقِي، سَأُسَافِرُ غَدًا إِلَى جَاكَرْتَا بِالْقِطَارِ لِحُضُورِ مُؤْتَمَرٍ عِلْمِيٍّ فِي الْجَامِعَةِ.\n(Halo temanku, besok aku akan berangkat ke Jakarta naik kereta untuk menghadiri konferensi ilmiah di universitas.)',
    },
  ],
};
