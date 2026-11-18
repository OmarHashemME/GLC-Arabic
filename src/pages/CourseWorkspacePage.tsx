import React, { useMemo, useState, useRef } from 'react';
import {
  BookOpen,
  Menu,
  GraduationCap,
  X,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Check,
  Info,
  FileText,
  Lightbulb,
  Volume2,
  Mic,
  Square,
  Download,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { COURSES } from '../data';
import { useLearner } from '../context/LearnerContext';
import { calculateCourseProgress, getCourseLessons } from '../utils/arabicText';
import { SmartArabicText } from '../components/SmartArabicText';
import type { Exercise } from '../types/curriculum';

interface CourseWorkspacePageProps {
  courseId: string;
}

type WorkspaceView = 'overview' | 'lesson' | 'materials' | 'exam';

export const CourseWorkspacePage: React.FC<CourseWorkspacePageProps> = ({
  courseId,
}) => {
  const {
    uiLang,
    navigate,
    courseProgress,
    markLessonComplete,
    examScores,
    saveExamScore,
    speakArabic,
  } = useLearner();

  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
  const flatLessons = useMemo(() => getCourseLessons(course), [course]);
  const completedIds = courseProgress[course.id] ?? [];
  const progress = calculateCourseProgress(course, completedIds);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [view, setView] = useState<WorkspaceView>('overview');
  const [overviewTab, setOverviewTab] = useState<'info' | 'syllabus'>('info');
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [lessonTab, setLessonTab] = useState<'learning' | 'practice'>('learning');
  const [studyMode, setStudyMode] = useState<'bilingual' | 'immersion'>('immersion');
  const [showTashkeel, setShowTashkeel] = useState(true);
  const [selfChecked, setSelfChecked] = useState(false);
  const [stepDropdownOpen, setStepDropdownOpen] = useState(false);
  const [openModuleIds, setOpenModuleIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(course.modules.map((m) => [m.id, true]))
  );

  // Practice & Exam interactive states
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const [examAnswers, setExamAnswers] = useState<Record<string, string>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [recordingId, setRecordingId] = useState<string | null>(null);
  const [recordedClips, setRecordedClips] = useState<Record<string, string>>({});
  const [micNote, setMicNote] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const currentLessonEntry = flatLessons[activeLessonIdx] ?? flatLessons[0];
  const currentLesson = currentLessonEntry?.lesson;

  const startOrJumpLesson = (idx: number) => {
    setActiveLessonIdx(idx);
    setView('lesson');
    setLessonTab('learning');
    setSelfChecked(false);
    setStepDropdownOpen(false);
    setSidebarOpen(false);
  };

  const handleNextLesson = () => {
    if (!currentLesson || !selfChecked) return;
    markLessonComplete(course.id, currentLesson.id);
    if (activeLessonIdx < flatLessons.length - 1) {
      setActiveLessonIdx((i) => i + 1);
      setLessonTab('learning');
      setSelfChecked(false);
    } else {
      setView('exam');
    }
  };

  const handleToggleRecording = async (exId: string) => {
    if (recordingId === exId) {
      mediaRecorderRef.current?.stop();
      setRecordingId(null);
      return;
    }

    setMicNote(null);
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setRecordedClips((prev) => ({ ...prev, [exId]: 'simulated' }));
      setMicNote('Rekaman simulasi tersimpan (mikrofon browser tidak tersedia).');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedClips((prev) => ({ ...prev, [exId]: url }));
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingId(exId);
    } catch {
      setRecordedClips((prev) => ({ ...prev, [exId]: 'simulated' }));
      setMicNote('Izin mikrofon tidak aktif; latihan pelafalan ditandai selesai.');
    }
  };

  const handleDownloadMaterial = (title: string, content: string) => {
    const blob = new Blob([`${title}\n\n${content}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const allCourseExercises = useMemo(
    () => flatLessons.flatMap((item) => item.lesson.exercises),
    [flatLessons]
  );

  const handleSubmitExam = () => {
    const scoreable = allCourseExercises.filter((ex) => ex.type !== 'speaking');
    const total = scoreable.length || 1;
    const correct = scoreable.filter(
      (ex) => examAnswers[ex.id] === ex.correctAnswer
    ).length;
    const pct = Math.round((correct / total) * 100);
    saveExamScore(course.id, pct);
    setExamSubmitted(true);
  };

  const renderExerciseCard = (
    ex: Exercise,
    answerMap: Record<string, string>,
    onAnswer: (exId: string, val: string) => void
  ) => {
    const chosen = answerMap[ex.id];
    const isAnswered = Boolean(chosen);
    const isCorrect = chosen === ex.correctAnswer;

    return (
      <div
        key={ex.id}
        className="p-5 rounded-xl bg-gray-50 border border-gray-200 space-y-3.5"
      >
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            {ex.type.replace('-', ' ')}
          </span>
          <p className="text-sm font-bold text-slate-900">{ex.promptId}</p>
          <p
            dir="rtl"
            className="font-arabic-reading text-base font-semibold text-slate-800"
          >
            {ex.promptAr}
          </p>
        </div>

        {ex.type === 'listening' && ex.audioScriptAr && (
          <div className="p-3.5 rounded-lg bg-white border border-gray-200 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-600">
              Putar audio bahasa Arab lalu jawab pertanyaan di bawah:
            </span>
            <button
              type="button"
              onClick={() => speakArabic(ex.audioScriptAr!)}
              className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Putar Audio Arab</span>
            </button>
          </div>
        )}

        {ex.sentenceWithBlankAr && (
          <div
            dir="rtl"
            className="p-3.5 rounded-lg bg-white border border-gray-200 font-arabic-reading text-lg text-slate-900"
          >
            {ex.sentenceWithBlankAr}
          </div>
        )}

        {ex.type === 'speaking' ? (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => speakArabic(ex.correctAnswer)}
                className="px-3.5 py-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-100 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                <span>Dengar Contoh</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleRecording(ex.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  recordingId === ex.id
                    ? 'bg-rose-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {recordingId === ex.id ? (
                  <>
                    <Square className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hentikan Rekaman</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>Rekam Suara Saya</span>
                  </>
                )}
              </button>
            </div>

            {recordedClips[ex.id] && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-2">
                <p className="font-semibold">
                  Latihan berbicara terekam! {micNote ?? ''}
                </p>
                {recordedClips[ex.id] !== 'simulated' && (
                  <audio controls src={recordedClips[ex.id]} className="w-full h-8" />
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2">
            {ex.options?.map((opt) => {
              const selected = chosen === opt;
              let cls =
                'bg-white border-gray-200 text-slate-800 hover:border-indigo-300';
              if (selected && isCorrect) {
                cls = 'bg-emerald-50 border-emerald-600 text-emerald-900';
              } else if (selected && !isCorrect) {
                cls = 'bg-rose-50 border-rose-500 text-rose-900';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onAnswer(ex.id, opt)}
                  className={`px-4 py-2.5 rounded-lg border text-sm font-medium text-start transition-colors cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {isAnswered && (
          <div
            className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{ex.explanationId}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 flex flex-col">
      {/* Shell B: Distraction-Free Course Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Kembali ke Beranda"
              data-testid="course-back-home"
              className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
            >
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Buka sidebar modul kursus"
              data-testid="course-sidebar-toggle"
              className="p-1.5 text-slate-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-center">
            <GraduationCap
              className="w-7 h-7 text-indigo-600"
              aria-hidden="true"
            />
          </div>

          <div className="relative shrink-0">
            {view === 'overview' ? (
              <button
                type="button"
                onClick={() => startOrJumpLesson(0)}
                data-testid="start-course-btn"
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Start Course
              </button>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setStepDropdownOpen((prev) => !prev)}
                  data-testid="course-step-btn"
                  className="px-3 py-1.5 rounded-lg hover:bg-gray-100 text-right flex items-center gap-2 cursor-pointer"
                >
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      Course step
                    </div>
                    <div className="text-sm font-bold text-slate-900 tabular-nums">
                      {activeLessonIdx + 1} of {flatLessons.length}
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </button>

                {stepDropdownOpen && (
                  <div className="absolute end-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg p-1.5 z-40">
                    {flatLessons.map((item, idx) => (
                      <button
                        key={item.lesson.id}
                        type="button"
                        onClick={() => startOrJumpLesson(idx)}
                        className={`w-full text-start px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                          idx === activeLessonIdx
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'text-slate-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="truncate">
                          {idx + 1}.{' '}
                          {uiLang === 'ar'
                            ? item.lesson.titleAr
                            : item.lesson.titleId}
                        </span>
                        {completedIds.includes(item.lesson.id) && (
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Collapsible Dark-Slate Study Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <aside
            data-testid="course-dark-sidebar"
            aria-label="Navigasi Kursus"
            className="w-80 max-w-[85vw] bg-slate-900 text-white h-full flex flex-col overflow-y-auto shadow-2xl"
          >
            <div className="p-5 flex items-start justify-between gap-3 border-b border-slate-800">
              <h2 className="text-lg font-bold leading-snug">
                {uiLang === 'ar' ? course.titleAr : course.titleId}
              </h2>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup sidebar"
                className="p-1 text-slate-400 hover:text-white rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 border-b border-slate-800 space-y-2.5">
              <div className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                PROGRESS
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 transition-all duration-300"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
              <div className="text-xs text-slate-300 tabular-nums">
                {progress.percent}% Complete
              </div>
            </div>

            <div className="border-b border-slate-800">
              {course.modules.map((mod) => {
                const isOpen = openModuleIds[mod.id] ?? true;
                return (
                  <div key={mod.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenModuleIds((prev) => ({
                          ...prev,
                          [mod.id]: !isOpen,
                        }))
                      }
                      className="w-full px-5 py-4 flex items-center justify-between gap-2 text-start text-sm font-bold text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <span>
                        {uiLang === 'ar' ? mod.titleAr : mod.titleId}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="pb-3 px-3 space-y-1">
                        {mod.lessons.map((lesson) => {
                          const flatIdx = flatLessons.findIndex(
                            (l) => l.lesson.id === lesson.id
                          );
                          const isDone = completedIds.includes(lesson.id);
                          const isCurrent =
                            view === 'lesson' && flatIdx === activeLessonIdx;

                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => startOrJumpLesson(flatIdx)}
                              className={`w-full text-start px-3 py-2.5 rounded-lg text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-slate-800 text-white font-semibold'
                                  : 'text-slate-300 hover:bg-slate-800/50'
                              }`}
                            >
                              <span className="truncate">
                                {flatIdx + 1}.{' '}
                                {uiLang === 'ar'
                                  ? lesson.titleAr
                                  : lesson.titleId}
                              </span>
                              {isDone && (
                                <Check
                                  className="w-4 h-4 text-emerald-400 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="py-5 space-y-1">
              <div className="px-5 pb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                COURSE TOOLS
              </div>

              <button
                type="button"
                onClick={() => {
                  setView('exam');
                  setSidebarOpen(false);
                }}
                className={`w-full px-5 py-3 flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer ${
                  view === 'exam'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Exam &amp; Grades</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setView('overview');
                  setSidebarOpen(false);
                }}
                className={`w-full px-5 py-3 flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer ${
                  view === 'overview'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Info className="w-4 h-4" aria-hidden="true" />
                <span>Course Info</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setView('materials');
                  setSidebarOpen(false);
                }}
                className={`w-full px-5 py-3 flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer ${
                  view === 'materials'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Materials</span>
              </button>
            </div>
          </aside>

          <button
            type="button"
            aria-label="Tutup latar belakang sidebar"
            onClick={() => setSidebarOpen(false)}
            className="flex-1 bg-slate-900/50 cursor-pointer"
          />
        </div>
      )}

      {/* Main Workspace Container */}
      <main className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        {view === 'overview' && (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
            <div
              role="tablist"
              aria-label="Course Overview Tabs"
              className="border-b border-gray-200 flex items-center px-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={overviewTab === 'info'}
                onClick={() => setOverviewTab('info')}
                className={`px-4 py-4 text-sm font-semibold border-b-2 cursor-pointer ${
                  overviewTab === 'info'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Course Information
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={overviewTab === 'syllabus'}
                onClick={() => setOverviewTab('syllabus')}
                className={`px-4 py-4 text-sm font-semibold border-b-2 cursor-pointer ${
                  overviewTab === 'syllabus'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Syllabus
              </button>
            </div>

            {overviewTab === 'info' ? (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-indigo-600 uppercase">
                    LEVEL: {course.level} · {course.durationHours} HOURS
                  </span>
                  <h1 className="text-2xl font-extrabold text-slate-900">
                    {uiLang === 'ar' ? course.titleAr : course.titleId}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {uiLang === 'ar' ? course.overviewAr : course.overviewId}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                    <div className="text-xs font-bold text-slate-500 uppercase">
                      Target Pelajar
                    </div>
                    <p className="text-sm text-slate-800">{course.audienceId}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                    <div className="text-xs font-bold text-slate-500 uppercase">
                      Prasyarat
                    </div>
                    <p className="text-sm text-slate-800">
                      {uiLang === 'ar'
                        ? course.prerequisitesAr
                        : course.prerequisitesId}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-8 space-y-6">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Course Syllabus
                </h2>

                <div className="space-y-6">
                  {course.modules.map((mod) => (
                    <div key={mod.id} className="space-y-3">
                      <h3 className="text-lg font-bold text-slate-900 pb-2 border-b border-gray-100">
                        {uiLang === 'ar' ? mod.titleAr : mod.titleId}
                      </h3>
                      <div className="space-y-2">
                        {mod.lessons.map((lesson) => {
                          const flatIdx = flatLessons.findIndex(
                            (l) => l.lesson.id === lesson.id
                          );
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => startOrJumpLesson(flatIdx)}
                              className="w-full p-3.5 rounded-xl bg-gray-50 hover:bg-indigo-50/60 border border-gray-100 flex items-center gap-3 text-start transition-colors cursor-pointer"
                            >
                              <span className="w-7 h-7 rounded-full bg-gray-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                                {flatIdx + 1}
                              </span>
                              <span className="text-sm font-semibold text-slate-800">
                                {uiLang === 'ar'
                                  ? lesson.titleAr
                                  : lesson.titleId}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {view === 'materials' && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold text-slate-900">
                Materials &amp; Lembar Belajar
              </h1>
              <p className="text-sm text-slate-500">
                Ringkasan kosakata PDF, tabel Sharaf, dan transkrip audio untuk kursus ini.
              </p>
            </div>

            <div className="space-y-4">
              {course.materials.map((mat) => (
                <div
                  key={mat.id}
                  className="p-5 rounded-xl bg-gray-50 border border-gray-200 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                        {mat.category}
                      </span>
                      <h2 className="text-base font-bold text-slate-900">
                        {uiLang === 'ar' ? mat.titleAr : mat.titleId}
                      </h2>
                      <p className="text-xs text-slate-600 mt-1">
                        {mat.summaryId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadMaterial(mat.titleId, mat.previewContent)
                      }
                      className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Unduh</span>
                    </button>
                  </div>
                  <pre
                    dir="rtl"
                    className="p-3.5 rounded-lg bg-white border border-gray-200 font-arabic-ui text-xs text-slate-700 whitespace-pre-wrap leading-relaxed"
                  >
                    {mat.previewContent}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'exam' && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  Exam &amp; Grades
                </h1>
                <p className="text-sm text-slate-500">
                  Ujian akhir gabungan untuk menilai penguasaan materi kursus ini.
                </p>
              </div>
              {examScores[course.id] !== undefined && (
                <div className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-extrabold tabular-nums">
                  Nilai Tersimpan: {examScores[course.id]}%
                </div>
              )}
            </div>

            <div className="space-y-4">
              {allCourseExercises.map((ex) =>
                renderExerciseCard(ex, examAnswers, (id, val) =>
                  setExamAnswers((prev) => ({ ...prev, [id]: val }))
                )
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleSubmitExam}
                className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
              >
                Kumpulkan &amp; Hitung Nilai
              </button>

              {examSubmitted && (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-bold text-emerald-700">
                    Skor Anda ({examScores[course.id] ?? 0}%) telah disimpan ke profil!
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('/discover')}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Jelajahi Kursus Lainnya
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'lesson' && currentLesson && (
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                LEVEL: {currentLesson.level}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {uiLang === 'ar'
                  ? currentLesson.titleAr
                  : currentLesson.titleId}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div
                  role="group"
                  aria-label="Mode Belajar"
                  className="inline-flex items-center p-1 bg-gray-100 border border-gray-200 rounded-xl"
                >
                  <button
                    type="button"
                    onClick={() => setStudyMode('bilingual')}
                    data-testid="mode-bilingual-btn"
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      studyMode === 'bilingual'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bilingual</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudyMode('immersion')}
                    data-testid="mode-immersion-btn"
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      studyMode === 'immersion'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <GraduationCap
                      className="w-3.5 h-3.5 text-rose-600"
                      aria-hidden="true"
                    />
                    <span>Immersion</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTashkeel((prev) => !prev)}
                  data-testid="tashkeel-toggle-btn"
                  className="px-3.5 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-slate-800 inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {showTashkeel ? (
                    <Eye className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  )}
                  <span>التشكيل (Tashkeel): {showTashkeel ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
              {studyMode === 'immersion' ? (
                <GraduationCap
                  className="w-5 h-5 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <Lightbulb
                  className="w-5 h-5 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-amber-900">
                  {studyMode === 'immersion'
                    ? 'Immersion Mode Active'
                    : 'Bilingual Mode Active'}
                </div>
                <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                  {studyMode === 'immersion'
                    ? 'Direkomendasikan untuk latihan fokus Arab. Ketuk kata Arab bergaris bawah untuk melihat terjemahan Bahasa Indonesia & akar kata.'
                    : 'Dukungan paralel Bahasa Arab dan Bahasa Indonesia aktif di bawah setiap blok materi.'}
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
              <div
                role="tablist"
                aria-label="Lesson Tabs"
                className="border-b border-gray-200 flex"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={lessonTab === 'learning'}
                  onClick={() => setLessonTab('learning')}
                  className={`flex-1 py-3.5 text-sm font-semibold border-b-2 cursor-pointer ${
                    lessonTab === 'learning'
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Learning
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lessonTab === 'practice'}
                  onClick={() => setLessonTab('practice')}
                  className={`flex-1 py-3.5 text-sm font-semibold border-b-2 cursor-pointer ${
                    lessonTab === 'practice'
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Practice
                </button>
              </div>

              {lessonTab === 'learning' ? (
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="pb-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>Panduan warna garis bawah i+1:</span>
                    <div className="flex items-center gap-3 font-semibold">
                      <span className="border-b-2 border-dotted border-indigo-500 text-slate-700">
                        A1–A2 Inti
                      </span>
                      <span className="border-b-2 border-dashed border-amber-500 text-slate-700">
                        B1–B2 Menengah
                      </span>
                      <span className="border-b-2 border-solid border-rose-500 text-slate-700">
                        C1–C2 Lanjut
                      </span>
                    </div>
                  </div>

                  {currentLesson.blocks.map((block) => {
                    if (block.type === 'heading') {
                      return (
                        <div key={block.id} className="space-y-1 pt-2">
                          {block.arabic && (
                            <div dir="rtl">
                              <SmartArabicText
                                text={block.arabic}
                                smartWords={currentLesson.smartWords}
                                showTashkeel={showTashkeel}
                                className="font-bold"
                              />
                            </div>
                          )}
                          {studyMode === 'bilingual' && (
                            <h2 className="text-lg font-extrabold text-slate-900">
                              {block.indonesian}
                            </h2>
                          )}
                        </div>
                      );
                    }

                    if (block.type === 'callout') {
                      return (
                        <div
                          key={block.id}
                          className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-2"
                        >
                          {block.arabic && (
                            <SmartArabicText
                              text={block.arabic}
                              smartWords={currentLesson.smartWords}
                              showTashkeel={showTashkeel}
                            />
                          )}
                          {studyMode === 'bilingual' && (
                            <p className="text-sm text-indigo-950 font-medium leading-relaxed">
                              {block.indonesian}
                            </p>
                          )}
                        </div>
                      );
                    }

                    if (block.type === 'bullets') {
                      return (
                        <div key={block.id} className="space-y-3">
                          {studyMode === 'bilingual' && (
                            <p className="text-sm font-semibold text-slate-800">
                              {block.indonesian}
                            </p>
                          )}
                          {block.arabicItems && (
                            <ul dir="rtl" className="space-y-2 list-disc list-inside">
                              {block.arabicItems.map((item, idx) => (
                                <li key={idx} className="text-slate-900">
                                  <div className="inline-block align-top">
                                    <SmartArabicText
                                      text={item}
                                      smartWords={currentLesson.smartWords}
                                      showTashkeel={showTashkeel}
                                    />
                                  </div>
                                </li>
                              ))}
                            </ul>
                          )}
                          {studyMode === 'bilingual' && block.indonesianItems && (
                            <ul className="space-y-1.5 list-disc list-inside text-sm text-slate-600 pt-1">
                              {block.indonesianItems.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    }

                    return (
                      <div key={block.id} className="space-y-2.5">
                        {block.arabic && (
                          <SmartArabicText
                            text={block.arabic}
                            smartWords={currentLesson.smartWords}
                            showTashkeel={showTashkeel}
                          />
                        )}
                        {studyMode === 'bilingual' && (
                          <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-gray-100">
                            {block.indonesian}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 sm:p-8 space-y-5">
                  {currentLesson.exercises.map((ex) =>
                    renderExerciseCard(ex, practiceAnswers, (id, val) =>
                      setPracticeAnswers((prev) => ({ ...prev, [id]: val }))
                    )
                  )}
                </div>
              )}
            </div>

            {/* Self-Check Gate */}
            <label className="block p-4 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selfChecked}
                  onChange={(e) => setSelfChecked(e.target.checked)}
                  data-testid="self-check-checkbox"
                  className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                />
                <span className="text-sm font-semibold text-amber-950">
                  Self-Check: I can explain this concept in my own words
                </span>
              </div>
            </label>

            {/* Bottom Navigation */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="button"
                disabled={activeLessonIdx === 0}
                onClick={() => {
                  if (activeLessonIdx > 0) {
                    startOrJumpLesson(activeLessonIdx - 1);
                  }
                }}
                className="px-4 py-2.5 rounded-lg bg-white border border-gray-200 text-sm font-semibold text-slate-600 hover:bg-gray-50 disabled:opacity-45 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                disabled={!selfChecked}
                onClick={handleNextLesson}
                data-testid="finish-lesson-btn"
                className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {activeLessonIdx < flatLessons.length - 1
                    ? 'Next Lesson'
                    : 'Finish Course'}
                </span>
                {activeLessonIdx < flatLessons.length - 1 && (
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
