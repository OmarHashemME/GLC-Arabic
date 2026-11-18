import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import type {
  CEFRLevel,
  CommunityPost,
  SkillCategory,
  SmartWord,
} from '../types/curriculum';
import { COMMUNITY_POSTS } from '../data';
import type { UILanguage } from '../i18n/translations';
import { isWebSpeechAvailable, selectArabicVoice } from '../utils/speech';
import { auth, googleProvider } from '../firebase';
import {
  createCloudCommunityPost,
  deleteWordBankItem,
  saveWordBankItem,
  subscribePublicCommunityPosts,
  subscribeUserData,
  syncOnGoogleSignIn,
  updateUserSettings,
  upsertCourseProgress,
} from '../services/firestoreSync';

export interface SpeakArabicOptions {
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export interface LearnerProfile {
  name: string;
  email: string;
  photoURL?: string;
  generalLevel: CEFRLevel;
  skillLevels: Partial<Record<SkillCategory, CEFRLevel>>;
}

export type CloudSyncStatus = 'local' | 'syncing' | 'synced' | 'error';

interface LearnerContextValue {
  uiLang: UILanguage;
  setUiLang: (lang: UILanguage) => void;
  toggleUiLang: () => void;
  currentPath: string;
  navigate: (to: string) => void;
  profile: LearnerProfile;
  setGeneralLevel: (level: CEFRLevel) => void;
  setSkillLevel: (skill: SkillCategory, level: CEFRLevel) => void;
  courseProgress: Record<string, string[]>;
  markLessonComplete: (courseId: string, lessonId: string) => void;
  examScores: Record<string, number>;
  saveExamScore: (courseId: string, scorePercent: number) => void;
  wordBank: SmartWord[];
  saveToWordBank: (word: SmartWord) => void;
  removeFromWordBank: (wordId: string) => void;
  isWordSaved: (wordId: string) => boolean;
  communityPosts: CommunityPost[];
  addCommunityPost: (
    post: Omit<CommunityPost, 'id' | 'createdAt' | 'replies'>
  ) => void;
  addCommunityReply: (postId: string, body: string) => void;
  speakArabic: (text: string, options?: SpeakArabicOptions) => boolean;
  stopSpeaking: () => void;
  isSpeechSupported: boolean;
  authUser: FirebaseUser | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  cloudSyncStatus: CloudSyncStatus;
  signInWithGoogle: () => Promise<void>;
  signOutGoogle: () => Promise<void>;
  clearAuthError: () => void;
}

const STORAGE_KEY = 'glc_arabic_state_v1';

const DEFAULT_PROFILE: LearnerProfile = {
  name: 'Budi Santoso',
  email: 'budi.santoso@example.com',
  generalLevel: 'B1',
  skillLevels: {},
};

const DEFAULT_PROGRESS: Record<string, string[]> = {
  'arabic-indonesian-cognates': ['lesson-cognates-1'],
};

const LearnerContext = createContext<LearnerContextValue | null>(null);

export const LearnerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [uiLang, setUiLangState] = useState<UILanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.uiLang === 'ar' || parsed.uiLang === 'id') return parsed.uiLang;
      }
    } catch {
      // ignore storage errors
    }
    return 'id';
  });

  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search || '/';
    }
    return '/';
  });

  const [profile, setProfile] = useState<LearnerProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.profile) return parsed.profile;
      }
    } catch {
      // ignore
    }
    return DEFAULT_PROFILE;
  });

  const [courseProgress, setCourseProgress] = useState<Record<string, string[]>>(
    () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.courseProgress) return parsed.courseProgress;
        }
      } catch {
        // ignore
      }
      return DEFAULT_PROGRESS;
    }
  );

  const [examScores, setExamScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.examScores) return parsed.examScores;
      }
    } catch {
      // ignore
    }
    return {};
  });

  const [wordBank, setWordBank] = useState<SmartWord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.wordBank)) return parsed.wordBank;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.communityPosts)) return parsed.communityPosts;
      }
    } catch {
      // ignore
    }
    return COMMUNITY_POSTS;
  });

  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>('local');

  const latestStateRef = useRef({
    uiLang,
    profile,
    courseProgress,
    examScores,
    wordBank,
  });

  useEffect(() => {
    latestStateRef.current = {
      uiLang,
      profile,
      courseProgress,
      examScores,
      wordBank,
    };
  }, [uiLang, profile, courseProgress, examScores, wordBank]);

  useEffect(() => {
    document.documentElement.lang = uiLang;
    document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  }, [uiLang]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          uiLang,
          profile,
          courseProgress,
          examScores,
          wordBank,
          communityPosts,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [uiLang, profile, courseProgress, examScores, wordBank, communityPosts]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname + window.location.search || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Listen to Firebase Authentication state & attach Firestore real-time listeners only when signed in
  useEffect(() => {
    let unsubUserData: (() => void) | null = null;
    let unsubCommunity: (() => void) | null = null;
    let cancelled = false;

    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      if (unsubUserData) {
        unsubUserData();
        unsubUserData = null;
      }
      if (unsubCommunity) {
        unsubCommunity();
        unsubCommunity = null;
      }

      setAuthUser(user);
      setAuthReady(true);

      if (!user) {
        setCloudSyncStatus('local');
        return;
      }

      setCloudSyncStatus('syncing');
      setProfile((prev) => ({
        ...prev,
        name: user.displayName || prev.name,
        email: user.email || prev.email,
        photoURL: user.photoURL || prev.photoURL,
      }));

      try {
        const snapshot = latestStateRef.current;
        await syncOnGoogleSignIn(user, {
          uiLang: snapshot.uiLang,
          generalLevel: snapshot.profile.generalLevel,
          skillLevels: snapshot.profile.skillLevels,
          courseProgress: snapshot.courseProgress,
          examScores: snapshot.examScores,
          wordBank: snapshot.wordBank,
        });

        if (cancelled) return;

        unsubUserData = subscribeUserData(user.uid, {
          onUser: (cloudUser) => {
            setProfile({
              name: cloudUser.displayName,
              email: cloudUser.email,
              photoURL: cloudUser.photoURL,
              generalLevel: cloudUser.generalLevel,
              skillLevels: cloudUser.skillLevels || {},
            });
            setUiLangState(cloudUser.uiLang);
            setCloudSyncStatus('synced');
          },
          onProgress: (progressMap, scoresMap) => {
            setCourseProgress(progressMap);
            setExamScores(scoresMap);
            setCloudSyncStatus('synced');
          },
          onWordBank: (words) => {
            setWordBank(words);
            setCloudSyncStatus('synced');
          },
          onError: (err) => {
            setCloudSyncStatus('error');
            setAuthError(
              err.message.includes('Quota exceeded')
                ? 'Kuota harian Firestore tercapai dan akan direset besok.'
                : 'Gagal menyinkronkan data ke cloud.'
            );
          },
        });

        unsubCommunity = subscribePublicCommunityPosts(
          (cloudPosts) => {
            if (cloudPosts.length > 0) {
              const cloudIds = new Set(cloudPosts.map((p) => p.id));
              const seededOnly = COMMUNITY_POSTS.filter((p) => !cloudIds.has(p.id));
              setCommunityPosts([...cloudPosts, ...seededOnly]);
            }
          },
          () => {
            // Keep seeded community posts visible if listener hits quota/permission edge case
          }
        );

        setCloudSyncStatus('synced');
      } catch (err) {
        if (!cancelled) {
          setCloudSyncStatus('error');
          const msg = err instanceof Error ? err.message : String(err);
          setAuthError(
            msg.includes('Quota exceeded')
              ? 'Kuota harian Firestore tercapai dan akan direset besok.'
              : 'Sinkronisasi akun Google mengalami kendala. Perubahan lokal tetap tersimpan.'
          );
        }
      }
    });

    return () => {
      cancelled = true;
      unsubAuth();
      if (unsubUserData) unsubUserData();
      if (unsubCommunity) unsubCommunity();
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Login Google dibatalkan sebelum selesai.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'Popup login diblokir oleh browser. Izinkan popup untuk melanjutkan login Google.'
        );
      } else {
        setAuthError('Gagal masuk dengan akun Google. Silakan coba lagi.');
      }
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signOutGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setProfile(DEFAULT_PROFILE);
      setCloudSyncStatus('local');
    } catch {
      setAuthError('Gagal keluar dari akun Google.');
    }
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', to);
      setCurrentPath(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const persistSettingsIfSignedIn = useCallback(
    (
      nextUiLang: UILanguage,
      nextLevel: CEFRLevel,
      nextSkillLevels: Partial<Record<SkillCategory, CEFRLevel>>
    ) => {
      if (!authUser) return;
      void updateUserSettings(authUser.uid, authUser, {
        uiLang: nextUiLang,
        generalLevel: nextLevel,
        skillLevels: nextSkillLevels,
      }).catch(() => {
        setCloudSyncStatus('error');
      });
    },
    [authUser]
  );

  const setUiLang = useCallback(
    (lang: UILanguage) => {
      setUiLangState(lang);
      const snap = latestStateRef.current;
      persistSettingsIfSignedIn(lang, snap.profile.generalLevel, snap.profile.skillLevels);
    },
    [persistSettingsIfSignedIn]
  );

  const toggleUiLang = useCallback(() => {
    setUiLangState((prev) => {
      const next = prev === 'id' ? 'ar' : 'id';
      const snap = latestStateRef.current;
      persistSettingsIfSignedIn(next, snap.profile.generalLevel, snap.profile.skillLevels);
      return next;
    });
  }, [persistSettingsIfSignedIn]);

  const setGeneralLevel = useCallback(
    (level: CEFRLevel) => {
      setProfile((prev) => {
        const next = { ...prev, generalLevel: level };
        persistSettingsIfSignedIn(
          latestStateRef.current.uiLang,
          level,
          next.skillLevels
        );
        return next;
      });
    },
    [persistSettingsIfSignedIn]
  );

  const setSkillLevel = useCallback(
    (skill: SkillCategory, level: CEFRLevel) => {
      setProfile((prev) => {
        const nextSkillLevels = { ...prev.skillLevels, [skill]: level };
        persistSettingsIfSignedIn(
          latestStateRef.current.uiLang,
          prev.generalLevel,
          nextSkillLevels
        );
        return {
          ...prev,
          skillLevels: nextSkillLevels,
        };
      });
    },
    [persistSettingsIfSignedIn]
  );

  const markLessonComplete = useCallback(
    (courseId: string, lessonId: string) => {
      setCourseProgress((prev) => {
        const existing = prev[courseId] || [];
        if (existing.includes(lessonId)) return prev;
        const nextLessons = [...existing, lessonId];
        if (authUser) {
          void upsertCourseProgress(
            authUser.uid,
            courseId,
            nextLessons,
            latestStateRef.current.examScores[courseId]
          ).catch(() => {
            setCloudSyncStatus('error');
          });
        }
        return { ...prev, [courseId]: nextLessons };
      });
    },
    [authUser]
  );

  const saveExamScore = useCallback(
    (courseId: string, scorePercent: number) => {
      setExamScores((prev) => ({ ...prev, [courseId]: scorePercent }));
      if (authUser) {
        const lessons = latestStateRef.current.courseProgress[courseId] || [];
        void upsertCourseProgress(
          authUser.uid,
          courseId,
          lessons,
          scorePercent
        ).catch(() => {
          setCloudSyncStatus('error');
        });
      }
    },
    [authUser]
  );

  const saveToWordBank = useCallback(
    (word: SmartWord) => {
      setWordBank((prev) => {
        if (prev.some((w) => w.id === word.id)) return prev;
        return [word, ...prev];
      });
      if (authUser) {
        void saveWordBankItem(authUser.uid, word).catch(() => {
          setCloudSyncStatus('error');
        });
      }
    },
    [authUser]
  );

  const removeFromWordBank = useCallback(
    (wordId: string) => {
      setWordBank((prev) => prev.filter((w) => w.id !== wordId));
      if (authUser) {
        void deleteWordBankItem(authUser.uid, wordId).catch(() => {
          setCloudSyncStatus('error');
        });
      }
    },
    [authUser]
  );

  const isWordSaved = useCallback(
    (wordId: string) => wordBank.some((w) => w.id === wordId),
    [wordBank]
  );

  const addCommunityPost = useCallback(
    (post: Omit<CommunityPost, 'id' | 'createdAt' | 'replies'>) => {
      const localId = `post-${Date.now()}`;
      setCommunityPosts((prev) => [
        {
          ...post,
          id: localId,
          createdAt: authUser ? 'Tersinkron Cloud' : 'Baru saja',
          replies: [],
        },
        ...prev,
      ]);
      if (authUser) {
        void createCloudCommunityPost(
          authUser,
          latestStateRef.current.profile.generalLevel,
          {
            category: post.category,
            title: post.title,
            arabicSnippet: post.arabicSnippet,
            body: post.body,
          }
        ).catch(() => {
          setCloudSyncStatus('error');
        });
      }
    },
    [authUser]
  );

  const addCommunityReply = useCallback(
    (postId: string, body: string) => {
      const trimmed = body.trim();
      if (!trimmed) return;
      setCommunityPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? {
                ...post,
                replies: [
                  ...post.replies,
                  {
                    id: `rep-${Date.now()}`,
                    author: profile.name,
                    authorLevel: profile.generalLevel,
                    createdAt: 'Baru saja',
                    body: trimmed,
                  },
                ],
              }
            : post
        )
      );
    },
    [profile.name, profile.generalLevel]
  );

  const isSpeechSupported = isWebSpeechAvailable();

  const stopSpeaking = useCallback(() => {
    if (!isWebSpeechAvailable()) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }, []);

  const speakArabic = useCallback(
    (text: string, options?: SpeakArabicOptions): boolean => {
      if (!isWebSpeechAvailable()) {
        options?.onError?.();
        return false;
      }

      try {
        const synth = window.speechSynthesis;
        synth.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ar-SA';
        utterance.rate = options?.rate ?? 0.88;

        const voices = synth.getVoices?.() ?? [];
        const arabicVoice = selectArabicVoice(voices);
        if (arabicVoice) {
          try {
            utterance.voice = arabicVoice;
          } catch {
            // fallback to setting utterance.lang when SpeechSynthesisVoice assignment is unsupported
          }
          utterance.lang = arabicVoice.lang;
        }

        let settled = false;
        const finish = (cb?: () => void) => {
          if (settled) return;
          settled = true;
          window.clearTimeout(safetyTimer);
          cb?.();
        };

        const safetyTimer = window.setTimeout(() => {
          finish(options?.onEnd);
        }, Math.max(4000, Math.min(15000, text.length * 160)));

        utterance.onstart = () => {
          options?.onStart?.();
        };
        utterance.onend = () => {
          finish(options?.onEnd);
        };
        utterance.onerror = () => {
          finish(options?.onError ?? options?.onEnd);
        };

        options?.onStart?.();
        synth.speak(utterance);
        return true;
      } catch {
        options?.onError?.();
        return false;
      }
    },
    []
  );

  return (
    <LearnerContext.Provider
      value={{
        uiLang,
        setUiLang,
        toggleUiLang,
        currentPath,
        navigate,
        profile,
        setGeneralLevel,
        setSkillLevel,
        courseProgress,
        markLessonComplete,
        examScores,
        saveExamScore,
        wordBank,
        saveToWordBank,
        removeFromWordBank,
        isWordSaved,
        communityPosts,
        addCommunityPost,
        addCommunityReply,
        speakArabic,
        stopSpeaking,
        isSpeechSupported,
        authUser,
        authReady,
        authLoading,
        authError,
        cloudSyncStatus,
        signInWithGoogle,
        signOutGoogle,
        clearAuthError,
      }}
    >
      {children}
    </LearnerContext.Provider>
  );
};

export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) {
    throw new Error('useLearner must be used inside LearnerProvider');
  }
  return ctx;
}
