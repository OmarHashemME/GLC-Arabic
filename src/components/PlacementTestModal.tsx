import React, { useState } from 'react';
import { X, CheckCircle2, Award } from 'lucide-react';
import { PLACEMENT_QUESTIONS } from '../data';
import { scorePlacementTest } from '../utils/arabicText';
import { useLearner } from '../context/LearnerContext';
import { CefrBadge } from './CefrBadge';

interface PlacementTestModalProps {
  open: boolean;
  onClose: () => void;
}

export const PlacementTestModal: React.FC<PlacementTestModalProps> = ({
  open,
  onClose,
}) => {
  const { setGeneralLevel } = useLearner();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const answeredCount = Object.keys(answers).length;
  const result = scorePlacementTest(answers, PLACEMENT_QUESTIONS);

  const handleApplyLevel = () => {
    setGeneralLevel(result.recommendedLevel);
    setSubmitted(false);
    setAnswers({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="GLC Arabic Placement Test"
      data-testid="placement-test-modal"
    >
      <div className="bg-white border border-gray-200 rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              GLC Arabic Placement Test (10 Soal)
            </h3>
            <p className="text-xs text-slate-500">
              Uji pemahaman kosakata serapan, Sharaf, dan bacaan untuk menentukan level CEFR Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tes penempatan"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <Award className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">
                  Hasil Evaluasi Anda ({result.correctCount} / {result.total} Benar)
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl font-extrabold text-slate-900">
                    Rekomendasi Level:
                  </span>
                  <CefrBadge level={result.recommendedLevel} circular />
                </div>
              </div>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Terapkan level ini ke profil Anda agar rekomendasi kursus di Home dan pembukaan materi di Discover otomatis menyesuaikan.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer"
                >
                  Ulangi Tes
                </button>
                <button
                  type="button"
                  onClick={handleApplyLevel}
                  className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Terapkan Level {result.recommendedLevel}</span>
                </button>
              </div>
            </div>
          ) : (
            PLACEMENT_QUESTIONS.map((q, idx) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500 tabular-nums">
                    Soal {idx + 1} / {PLACEMENT_QUESTIONS.length}
                  </span>
                  <CefrBadge level={q.levelWeight} />
                </div>
                <p className="text-sm font-semibold text-slate-900">{q.promptId}</p>
                {q.promptAr && (
                  <p
                    dir="rtl"
                    className="font-arabic-reading text-base font-semibold text-slate-800"
                  >
                    {q.promptAr}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = answers[q.id] === oIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                        }
                        className={`px-3.5 py-2 text-sm font-medium rounded-lg border text-start transition-colors cursor-pointer ${
                          selected
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-800 border-gray-200 hover:border-indigo-300'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {!submitted && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500 tabular-nums">
              Terjawab: {answeredCount} / {PLACEMENT_QUESTIONS.length}
            </span>
            <button
              type="button"
              disabled={answeredCount === 0}
              onClick={() => setSubmitted(true)}
              className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 rounded-lg transition-colors cursor-pointer"
            >
              Lihat Hasil Level
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
