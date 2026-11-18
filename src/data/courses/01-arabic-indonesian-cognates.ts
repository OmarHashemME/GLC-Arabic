import type { Course } from '../../types/curriculum';

export const arabicIndonesianCognatesCourse: Course = {
  id: 'arabic-indonesian-cognates',
  slug: 'arabic-indonesian-cognates',
  titleId: 'Kata Serapan Arab–Indonesia & Pergeseran Makna',
  titleAr: 'الْكَلِمَاتُ الْمُشْتَرَكَةُ بَيْنَ الْعَرَبِيَّةِ وَالْإِنْدُونِيسِيَّةِ',
  skill: 'vocabulary',
  level: 'A1',
  durationHours: 2.5,
  exerciseCount: 4,
  shortDescId:
    'Kuasai ratusan kosakata Arab Fusha yang sudah akrab di telinga penutur Indonesia sekaligus hindari jebakan pergeseran makna.',
  shortDescAr:
    'استثمر الكلمات العربية المألوفة في الإندونيسية وتجنّب فخاخ تغيّر الدلالة.',
  overviewId:
    'Bahasa Indonesia menyerap lebih dari 2.000 kata dari bahasa Arab. Kursus ini membantu Anda mempercepat penguasaan kosakata Fusha melalui pola serapan yang sudah dikenal, sekaligus membedakan kata yang mengalami penyempitan atau pergeseran makna.',
  overviewAr:
    'تضم اللغة الإندونيسية آلاف المفردات ذات الأصل العربي. يساعدك هذا المساق على استثمار هذا الرصيد اللغوي لتسريع الفهم مع التمييز الدقيق بين المعنى الأصلي في الفصحى والمعنى المتداول في إندونيسيا.',
  audienceId: 'Pemula tingkat A1 yang ingin membangun fondasi 200+ kosakata inti dengan cepat.',
  prerequisitesId: 'Tidak ada prasyarat',
  prerequisitesAr: 'لا يُشترط مستوى مسبق',
  modules: [
    {
      id: 'mod-cognates-1',
      titleId: 'Modul 1: Serapan Identik vs. Pergeseran Makna',
      titleAr: 'الوحدة ١: الكلمات المتطابقة وتغيّر المعنى',
      lessons: [
        {
          id: 'lesson-cognates-1',
          titleId: 'Serapan Kehidupan Sehari-hari & Jebakan False Friends',
          titleAr: 'المفردات اليومية وفخاخ الأصدقاء المزيفين',
          level: 'A1',
          estimatedMinutes: 15,
          smartWords: [
            {
              id: 'sw-maktabah',
              arabicWithTashkeel: 'مَكْتَبَةٌ',
              root: 'ك - ت - ب',
              pattern: 'مَفْعَلَة',
              level: 'A1',
              indonesianMeaning: 'Perpustakaan / Toko buku',
              indonesianNote:
                'Dalam bahasa Indonesia menjadi "maktab" (kantor/tempat tulis). Dalam Arab Fusha modern, مَكْتَبَة berarti perpustakaan atau toko buku.',
              arabicDefinition: 'مَكَانٌ لِحِفْظِ الْكُتُبِ وَقِرَاءَتِهَا',
              exampleAr: 'يَذْهَبُ الطُّلَّابُ إِلَى مَكْتَبَةٍ كَبِيرَةٍ كُلَّ صَبَاحٍ.',
              exampleId: 'Para mahasiswa pergi ke perpustakaan besar setiap pagi.',
            },
            {
              id: 'sw-hakeem',
              arabicWithTashkeel: 'حَكِيمٌ',
              root: 'ح - ك - م',
              pattern: 'فَعِيل',
              level: 'A2',
              indonesianMeaning: 'Bijaksana (atau Dokter dalam istilah klasik)',
              indonesianNote:
                'False friend penting! Di Indonesia "hakim" berarti pengadil di pengadilan (Arab: قَاضٍ). Dalam bahasa Arab, حَكِيمٌ berarti orang yang penuh hikmah/bijaksana.',
              arabicDefinition: 'صَاحِبُ الْحِكْمَةِ وَالرَّأْيِ السَّدِيدِ',
              exampleAr: 'الْمُعَلِّمُ رَجُلٌ حَكِيمٌ يَسْمَعُ آراءَ طُلَّابِهِ.',
              exampleId: 'Guru itu adalah sosok yang bijaksana dan mendengarkan pendapat muridnya.',
            },
            {
              id: 'sw-sihhah',
              arabicWithTashkeel: 'الصِّحَّةُ',
              root: 'ص - ح - ح',
              pattern: 'فِعْلَة',
              level: 'A1',
              indonesianMeaning: 'Kesehatan',
              indonesianNote:
                'Serapan langsung menjadi kata "sehat" dalam bahasa Indonesia. Akar katanya ص-ح-ح juga melahirkan kata صَحِيح (benar/shahih).',
              arabicDefinition: 'سَلَامَةُ الْجِسْمِ وَالْعَقْلِ مِنَ الْمَرَضِ',
              exampleAr: 'الصِّحَّةُ نِعْمَةٌ عَظِيمَةٌ يَجِبُ أَنْ نَشْكُرَ اللَّهَ عَلَيْهَا.',
              exampleId: 'Kesehatan adalah nikmat besar yang wajib kita syukuri.',
            },
            {
              id: 'sw-mustashfa',
              arabicWithTashkeel: 'مُسْتَشْفًى',
              root: 'ش - ف - ي',
              pattern: 'مُسْتَفْعَل',
              level: 'B1',
              indonesianMeaning: 'Rumah sakit',
              indonesianNote:
                'Berakar dari ش-ف-ي (syifa / kesembuhan). Pola مُسْتَفْعَل di sini menunjukkan tempat mencari kesembuhan.',
              arabicDefinition: 'مُؤَسَّسَةٌ طِبِّيَّةٌ لِعِلَاجِ الْمَرْضَى',
              exampleAr: 'يَعْمَلُ خَالِي طَبِيبًا فِي مُسْتَشْفًى وَطَنِيٍّ.',
              exampleId: 'Paman saya bekerja sebagai dokter di rumah sakit nasional.',
            },
          ],
          blocks: [
            {
              id: 'b-cog-1',
              type: 'heading',
              arabic: 'استثمار الرصيد اللغوي المشترك',
              indonesian: 'Mengubah Modal Kata Serapan Indonesia Menjadi Kecepatan Belajar',
            },
            {
              id: 'b-cog-2',
              type: 'paragraph',
              arabic:
                'يَعْرِفُ الْمُتَعَلِّمُ الْإِنْدُونِيسِيُّ كَلِمَاتٍ كَثِيرَةً قَبْلَ أَنْ يَبْدَأَ دِرَاسَتَهُ، مِثْلَ الصِّحَّةُ وَالْوَقْتِ وَالْخَبَرِ. لَكِنَّهُ يَحْتَاجُ إِلَى الِانْتِبَاهِ عِنْدَمَا يَزُورُ مَكْتَبَةٌ أَوْ يَذْهَبُ إِلَى مُسْتَشْفًى فِي الْعَالَمِ الْعَرَبِيِّ.',
              indonesian:
                'Pembelajar Indonesia sebenarnya sudah mengenal banyak kata sebelum mulai belajar, seperti "sehat" (الصِّحَّةُ), "waktu", dan "kabar". Namun, perhatikan konteks penggunaannya saat mengunjungi perpustakaan (مَكْتَبَةٌ) atau rumah sakit (مُسْتَشْفًى) di dunia Arab.',
            },
            {
              id: 'b-cog-3',
              type: 'callout',
              arabic: 'تَنَبَّهْ: الرَّجُلُ الْحَكِيمُ لَيْسَ الْقَاضِيَ فِي الْمَحْكَمَةِ، بَلْ هُوَ صَاحِبُ الْحِكْمَةِ!',
              indonesian:
                'Waspadai False Friend: Dalam bahasa Indonesia "hakim" berarti pengadil di pengadilan, sedangkan dalam bahasa Arab حَكِيمٌ berarti orang yang bijaksana (pengadil = قَاضٍ).',
            },
          ],
          exercises: [
            {
              id: 'ex-cog-1',
              type: 'multiple-choice',
              promptId: 'Jika Anda ingin mengatakan "pengadil di pengadilan" dalam Bahasa Arab, kata mana yang tepat?',
              promptAr: 'ما الكلمة الصحيحة بمعنى «Pengadil di pengadilan»؟',
              options: ['حَكِيمٌ', 'قَاضٍ', 'مَكْتَبَةٌ', 'مُسْتَشْفًى'],
              correctAnswer: 'قَاضٍ',
              explanationId:
                'Benar! حَكِيمٌ berarti orang bijaksana, sedangkan hakim pengadilan dalam bahasa Arab adalah قَاضٍ (Qadhin).',
            },
            {
              id: 'ex-cog-2',
              type: 'fill-blank',
              promptId: 'Lengkapi kalimat: "Dokter bekerja di rumah sakit yang dekat."',
              promptAr: 'أكمل الجملة بالكلمة المناسبة:',
              sentenceWithBlankAr: 'يَعْمَلُ الطَّبِيبُ فِي ____ قَرِيبٍ.',
              options: ['مَكْتَبَةٌ', 'مُسْتَشْفًى', 'حَكِيمٌ'],
              correctAnswer: 'مُسْتَشْفًى',
              explanationId:
                'مُسْتَشْفًى berarti rumah sakit (tempat mencari syifa/kesembuhan).',
            },
          ],
        },
        {
          id: 'lesson-cognates-2',
          titleId: 'Kosakata Masyarakat, Ilmu & Adab',
          titleAr: 'مفردات المجتمع والعلم والأدب',
          level: 'A1',
          estimatedMinutes: 15,
          smartWords: [
            {
              id: 'sw-mujtama',
              arabicWithTashkeel: 'الْمُجْتَمَعُ',
              root: 'ج - م - ع',
              pattern: 'مُفْتَعَل',
              level: 'A2',
              indonesianMeaning: 'Masyarakat / Komunitas',
              indonesianNote:
                'Berakar dari ج-م-ع yang juga menjadi kata serapan "jamaah", "majemuk", dan "Jumat" dalam Bahasa Indonesia.',
              arabicDefinition: 'مَجْمُوعَةٌ مِنَ النَّاسِ تَعِيشُ مَعًا فِي مَكَانٍ وَاحِدٍ',
              exampleAr: 'يَتَعَاوَنُ الْمُجْتَمَعُ لِحِمَايَةِ الْبِيئَةِ.',
              exampleId: 'Masyarakat bekerja sama untuk melindungi lingkungan.',
            },
            {
              id: 'sw-jamiah',
              arabicWithTashkeel: 'الْجَامِعَةُ',
              root: 'ج - م - ع',
              pattern: 'فَاعِلَة',
              level: 'A1',
              indonesianMeaning: 'Universitas',
              indonesianNote:
                'Satu rumpun akar dengan masjid "Jami" (tempat berkumpul). الْجَامِعَةُ berarti himpunan berbagai cabang ilmu (universitas).',
              arabicDefinition: 'مُؤَسَّسَةٌ لِلتَّعْلِيمِ الْعَالِي وَالْبَحْثِ الْعِلْمِيِّ',
              exampleAr: 'تَدْرُسُ أُخْتِي الطِّبَّ فِي الْجَامِعَةِ.',
              exampleId: 'Saudari saya kuliah kedokteran di universitas.',
            },
          ],
          blocks: [
            {
              id: 'b-cog-4',
              type: 'heading',
              arabic: 'جَذْرٌ وَاحِدٌ، مَعَانٍ مُتَعَدِّدَةٌ',
              indonesian: 'Satu Akar Kata (ج - م - ع) Melahirkan Banyak Kata Serapan',
            },
            {
              id: 'b-cog-5',
              type: 'bullets',
              arabicItems: [
                'الْمُجْتَمَعُ : النَّاسُ الَّذِينَ يَعِيشُونَ مَعًا فِي بَلَدٍ وَاحِدٍ.',
                'الْجَامِعَةُ : مَكَانُ الدِّرَاسَةِ بَعْدَ الْمَدْرَسَةِ الثَّانَوِيَّةِ.',
              ],
              indonesian: 'Perhatikan bagaimana dua kata populer berikut berbagi akar yang sama:',
              indonesianItems: [
                'الْمُجْتَمَعُ (Al-Mujtama‘): Masyarakat (terkait kata jamaah / majemuk).',
                'الْجَامِعَةُ (Al-Jāmi‘ah): Universitas (tempat berkumpulnya para penuntut ilmu).',
              ],
            },
          ],
          exercises: [
            {
              id: 'ex-cog-3',
              type: 'multiple-choice',
              promptId: 'Apa arti kata الْجَامِعَةُ dalam konteks pendidikan modern?',
              promptAr: 'ما معنى «الْجَامِعَةُ»؟',
              options: ['Perpustakaan', 'Universitas', 'Rumah Sakit', 'Sekolah Dasar'],
              correctAnswer: 'Universitas',
              explanationId: 'الْجَامِعَةُ adalah kata baku Bahasa Arab untuk Universitas.',
            },
          ],
        },
      ],
    },
  ],
  materials: [
    {
      id: 'mat-cog-1',
      titleId: 'Daftar 40 Kata Serapan & False Friends Arab-Indonesia',
      titleAr: 'قائمة ٤٠ كلمة بين التطابق وتغيّر المعنى',
      category: 'pdf-vocab',
      summaryId: 'Ringkasan PDF berisi perbandingan makna Indonesia vs. Arab Fusha lengkap dengan harakat.',
      previewContent:
        '1. حَكِيم (Bijaksana, bukan hakim pengadilan/قَاضٍ)\n2. مَكْتَبَة (Perpustakaan, bukan sekadar maktab/kantor)\n3. مُجْتَمَع (Masyarakat, akar ج-م-ع)\n4. صِحَّة (Kesehatan, akar ص-ح-ح)',
    },
  ],
};
