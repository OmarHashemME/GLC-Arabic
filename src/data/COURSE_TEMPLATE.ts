import type { Course } from '../types/curriculum';

/**
 * ============================================================================
 * GLC ARABIC — PLUG-AND-PLAY COURSE TEMPLATE
 * ============================================================================
 * How to add a new course to GLC Arabic:
 * 1. Copy this file into `src/data/courses/07-your-course-slug.ts` and update
 *    the import path above to `'../../types/curriculum'`.
 * 2. Rename `courseTemplate` to a descriptive export name (e.g., `balaghahCourse`).
 * 3. Fill in the Indonesian + Arabic content, `smartWords` (for i+1 popovers),
 *    and `exercises` (`multiple-choice`, `fill-blank`, `listening`, or `speaking`).
 * 4. Import and append your exported course object to `COURSES` in `src/data/index.ts`.
 * Every Discovery filter, Skill Hub, Learning Path, and Progress Tracker updates automatically!
 */

export const courseTemplate: Course = {
  id: 'your-course-id', // Unique kebab-case ID
  slug: 'your-course-id', // Matches URL `/course/:courseId`
  titleId: 'Judul Kursus Bahasa Indonesia',
  titleAr: 'عُنْوَانُ الْمَسَاقِ بِالْعَرَبِيَّةِ',
  skill: 'reading', // 'reading' | 'listening' | 'speaking' | 'writing' | 'vocabulary' | 'grammar'
  level: 'A2', // 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  durationHours: 3, // Used in Duration filter (<3h, 3-5h, 5+h)
  exerciseCount: 4,
  featured: false,
  shortDescId: 'Deskripsi singkat 1-2 kalimat untuk kartu Discover.',
  shortDescAr: 'وصف موجز للمساق يظهر في بطاقات الاستكشاف.',
  overviewId: 'Penjelasan lengkap tujuan kursus dan manfaat bagi pembelajar Indonesia.',
  overviewAr: 'نظرة عامة شاملة حول أهداف المساق ومخرجاته.',
  audienceId: 'Target pembelajar (mis. Pemula A2 yang ingin lancar membaca).',
  prerequisitesId: 'Tidak ada prasyarat',
  prerequisitesAr: 'لا يوجد',
  modules: [
    {
      id: 'mod-template-1',
      titleId: 'Modul 1: Judul Modul',
      titleAr: 'الوحدة ١: عنوان الوحدة',
      lessons: [
        {
          id: 'lesson-template-1',
          titleId: 'Pelajaran 1: Judul Pelajaran',
          titleAr: 'الدرس ١: عنوان الدرس',
          level: 'A2',
          estimatedMinutes: 15,
          smartWords: [
            {
              id: 'sw-example',
              arabicWithTashkeel: 'كِتَابٌ',
              root: 'ك - ت - ب',
              pattern: 'فِعَال',
              level: 'A1',
              indonesianMeaning: 'Buku',
              indonesianNote: 'Diserap langsung menjadi kata "kitab" dalam Bahasa Indonesia.',
              arabicDefinition: 'صُحُفٌ مَجْمُوعَةٌ تُقْرَأُ لِلْعِلْمِ أَوِ الْأَدَبِ',
              exampleAr: 'هَذَا كِتَابٌ مُفِيدٌ لِلْمُبْتَدِئِينَ.',
              exampleId: 'Ini adalah buku yang bermanfaat bagi pemula.',
            },
          ],
          blocks: [
            {
              id: 'b-temp-1',
              type: 'heading',
              arabic: 'عُنْوَانُ الْفَقْرَةِ',
              indonesian: 'Subjudul Penjelasan dalam Bahasa Indonesia',
            },
            {
              id: 'b-temp-2',
              type: 'paragraph',
              arabic: 'هَذَا كِتَابٌ جَدِيدٌ يُسَاعِدُ الطُّلَّابَ.',
              indonesian: 'Ini adalah buku baru yang membantu para pelajar.',
            },
          ],
          exercises: [
            {
              id: 'ex-temp-1',
              type: 'multiple-choice',
              promptId: 'Pertanyaan latihan dalam Bahasa Indonesia:',
              promptAr: 'السؤال باللغة العربية:',
              options: ['Pilihan A', 'Pilihan B', 'Pilihan C'],
              correctAnswer: 'Pilihan A',
              explanationId: 'Penjelasan singkat mengapa Pilihan A benar.',
            },
          ],
        },
      ],
    },
  ],
  materials: [
    {
      id: 'mat-temp-1',
      titleId: 'Lembar Kosakata PDF',
      titleAr: 'ورقة المفردات',
      category: 'pdf-vocab',
      summaryId: 'Ringkasan materi pelajaran untuk diunduh.',
      previewContent: 'كِتَابٌ (Buku) · كَاتِبٌ (Penulis)',
    },
  ],
};
