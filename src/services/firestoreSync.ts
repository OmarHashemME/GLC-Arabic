import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import type { User as FirebaseUser } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { CEFRLevel, CommunityPost, SkillCategory, SmartWord } from '../types/curriculum';
import type { UILanguage } from '../i18n/translations';
import {
  mergeCourseProgressMaps,
  mergeWordBankLists,
  sanitizeCommunityPostInput,
  sanitizeCourseProgressInput,
  sanitizeUserProfileInput,
  sanitizeWordBankInput,
} from '../utils/firebasePayload';

export interface CloudUserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  uiLang: UILanguage;
  generalLevel: CEFRLevel;
  skillLevels: Partial<Record<SkillCategory, CEFRLevel>>;
}

export interface LocalGuestSnapshot {
  uiLang: UILanguage;
  generalLevel: CEFRLevel;
  skillLevels: Partial<Record<SkillCategory, CEFRLevel>>;
  courseProgress: Record<string, string[]>;
  examScores: Record<string, number>;
  wordBank: SmartWord[];
}

export async function syncOnGoogleSignIn(
  authUser: FirebaseUser,
  localState: LocalGuestSnapshot
): Promise<void> {
  const userPath = `users/${authUser.uid}`;
  const userRef = doc(db, 'users', authUser.uid);

  let existingCloudUser: CloudUserProfile | null = null;
  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      existingCloudUser = snap.data() as CloudUserProfile;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!existingCloudUser) {
    const userPayload = sanitizeUserProfileInput({
      uid: authUser.uid,
      displayName: authUser.displayName || authUser.email?.split('@')[0] || 'Pelajar GLC',
      email: authUser.email || '',
      photoURL: authUser.photoURL,
      uiLang: localState.uiLang,
      generalLevel: localState.generalLevel,
      skillLevels: localState.skillLevels,
    });

    try {
      await setDoc(userRef, {
        ...userPayload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
  } else {
    const updatedUserPayload = sanitizeUserProfileInput({
      uid: authUser.uid,
      displayName:
        authUser.displayName || existingCloudUser.displayName || 'Pelajar GLC',
      email: authUser.email || existingCloudUser.email,
      photoURL: authUser.photoURL || existingCloudUser.photoURL,
      uiLang: existingCloudUser.uiLang || localState.uiLang,
      generalLevel: existingCloudUser.generalLevel || localState.generalLevel,
      skillLevels: existingCloudUser.skillLevels || localState.skillLevels,
    });

    try {
      await updateDoc(userRef, {
        displayName: updatedUserPayload.displayName,
        email: updatedUserPayload.email,
        ...(updatedUserPayload.photoURL
          ? { photoURL: updatedUserPayload.photoURL }
          : {}),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  }

  // Merge any local guest course progress / exam scores into Firestore
  const progressColPath = `users/${authUser.uid}/courseProgress`;
  const progressCol = collection(db, 'users', authUser.uid, 'courseProgress');
  let cloudProgressMap: Record<string, string[]> = {};
  const cloudExamMap: Record<string, number> = {};

  try {
    const progressSnap = await getDocs(
      query(progressCol, where('userId', '==', authUser.uid))
    );
    progressSnap.forEach((docSnap) => {
      const data = docSnap.data();
      if (Array.isArray(data.completedLessonIds)) {
        cloudProgressMap[docSnap.id] = data.completedLessonIds;
      }
      if (typeof data.examScore === 'number') {
        cloudExamMap[docSnap.id] = data.examScore;
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, progressColPath);
  }

  const mergedProgress = mergeCourseProgressMaps(
    localState.courseProgress,
    cloudProgressMap
  );
  const allProgressCourseIds = new Set([
    ...Object.keys(mergedProgress),
    ...Object.keys(localState.examScores),
  ]);

  for (const cid of allProgressCourseIds) {
    const localLessons = mergedProgress[cid] ?? [];
    const cloudLessons = cloudProgressMap[cid] ?? [];
    const localScore = localState.examScores[cid];
    const cloudScore = cloudExamMap[cid];
    const hasNewLessons = localLessons.some((l) => !cloudLessons.includes(l));
    const hasNewScore =
      typeof localScore === 'number' &&
      (typeof cloudScore !== 'number' || localScore > cloudScore);

    if (hasNewLessons || hasNewScore) {
      await upsertCourseProgress(authUser.uid, cid, localLessons, hasNewScore ? localScore : cloudScore, Boolean(cloudProgressMap[cid] || typeof cloudScore === 'number'));
    }
  }

  // Merge any local guest saved Word Bank entries into Firestore
  if (localState.wordBank.length > 0) {
    const wordBankColPath = `users/${authUser.uid}/wordBank`;
    const wordBankCol = collection(db, 'users', authUser.uid, 'wordBank');
    const cloudWords: SmartWord[] = [];
    try {
      const wordSnap = await getDocs(
        query(wordBankCol, where('userId', '==', authUser.uid))
      );
      wordSnap.forEach((docSnap) => {
        cloudWords.push(docSnap.data() as SmartWord);
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, wordBankColPath);
    }

    const cloudIds = new Set(cloudWords.map((w) => w.id));
    const mergedWords = mergeWordBankLists(localState.wordBank, cloudWords);
    for (const w of mergedWords) {
      if (!cloudIds.has(w.id)) {
        await saveWordBankItem(authUser.uid, w);
      }
    }
  }
}

export async function updateUserSettings(
  userId: string,
  user: FirebaseUser,
  updates: {
    uiLang: UILanguage;
    generalLevel: CEFRLevel;
    skillLevels: Partial<Record<SkillCategory, CEFRLevel>>;
  }
): Promise<void> {
  const path = `users/${userId}`;
  const payload = sanitizeUserProfileInput({
    uid: userId,
    displayName: user.displayName || user.email?.split('@')[0] || 'Pelajar GLC',
    email: user.email || '',
    photoURL: user.photoURL,
    uiLang: updates.uiLang,
    generalLevel: updates.generalLevel,
    skillLevels: updates.skillLevels,
  });

  try {
    await updateDoc(doc(db, 'users', userId), {
      uiLang: payload.uiLang,
      generalLevel: payload.generalLevel,
      skillLevels: payload.skillLevels,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function upsertCourseProgress(
  userId: string,
  courseId: string,
  completedLessonIds: string[],
  examScore?: number,
  knownExists?: boolean
): Promise<void> {
  const path = `users/${userId}/courseProgress/${courseId}`;
  const ref = doc(db, 'users', userId, 'courseProgress', courseId);
  const payload = sanitizeCourseProgressInput({
    userId,
    courseId,
    completedLessonIds,
    examScore,
  });

  let existsAlready = knownExists;
  if (existsAlready === undefined) {
    try {
      const snap = await getDoc(ref);
      existsAlready = snap.exists();
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  }

  if (existsAlready) {
    try {
      await updateDoc(ref, {
        completedLessonIds: payload.completedLessonIds,
        ...(typeof payload.examScore === 'number'
          ? { examScore: payload.examScore }
          : {}),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  } else {
    try {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }
}

export async function saveWordBankItem(
  userId: string,
  word: SmartWord
): Promise<void> {
  const payload = sanitizeWordBankInput(userId, word);
  const path = `users/${userId}/wordBank/${payload.id}`;
  try {
    await setDoc(doc(db, 'users', userId, 'wordBank', payload.id), {
      ...payload,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteWordBankItem(
  userId: string,
  wordId: string
): Promise<void> {
  const path = `users/${userId}/wordBank/${wordId}`;
  try {
    await deleteDoc(doc(db, 'users', userId, 'wordBank', wordId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createCloudCommunityPost(
  user: FirebaseUser,
  authorLevel: CEFRLevel,
  input: {
    category: CommunityPost['category'];
    title: string;
    arabicSnippet?: string;
    body: string;
  }
): Promise<void> {
  const postId = `post-${Date.now()}`;
  const path = `communityPosts/${postId}`;
  const payload = sanitizeCommunityPostInput({
    id: postId,
    authorId: user.uid,
    authorName: user.displayName || user.email?.split('@')[0] || 'Pelajar GLC',
    authorLevel,
    category: input.category,
    title: input.title,
    arabicSnippet: input.arabicSnippet,
    body: input.body,
  });

  try {
    await setDoc(doc(db, 'communityPosts', postId), {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeUserData(
  userId: string,
  callbacks: {
    onUser: (profile: CloudUserProfile) => void;
    onProgress: (
      progress: Record<string, string[]>,
      examScores: Record<string, number>
    ) => void;
    onWordBank: (words: SmartWord[]) => void;
    onError: (err: Error) => void;
  }
): Unsubscribe {
  const userPath = `users/${userId}`;
  const unsubUser = onSnapshot(
    doc(db, 'users', userId),
    (snap) => {
      if (snap.exists()) {
        callbacks.onUser(snap.data() as CloudUserProfile);
      }
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, userPath);
      } catch (wrapped) {
        callbacks.onError(wrapped as Error);
      }
    }
  );

  const progressPath = `users/${userId}/courseProgress`;
  const unsubProgress = onSnapshot(
    query(
      collection(db, 'users', userId, 'courseProgress'),
      where('userId', '==', userId)
    ),
    (snapshot) => {
      const progressMap: Record<string, string[]> = {};
      const scoresMap: Record<string, number> = {};
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (Array.isArray(data.completedLessonIds)) {
          progressMap[docSnap.id] = data.completedLessonIds;
        }
        if (typeof data.examScore === 'number') {
          scoresMap[docSnap.id] = data.examScore;
        }
      });
      callbacks.onProgress(progressMap, scoresMap);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, progressPath);
      } catch (wrapped) {
        callbacks.onError(wrapped as Error);
      }
    }
  );

  const wordBankPath = `users/${userId}/wordBank`;
  const unsubWordBank = onSnapshot(
    query(
      collection(db, 'users', userId, 'wordBank'),
      where('userId', '==', userId)
    ),
    (snapshot) => {
      const words: SmartWord[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        words.push({
          id: data.id,
          arabicWithTashkeel: data.arabicWithTashkeel,
          root: data.root,
          pattern: data.pattern,
          level: data.level,
          indonesianMeaning: data.indonesianMeaning,
          indonesianNote: data.indonesianNote,
          arabicDefinition: data.arabicDefinition,
          exampleAr: data.exampleAr,
          exampleId: data.exampleId,
        });
      });
      callbacks.onWordBank(words);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, wordBankPath);
      } catch (wrapped) {
        callbacks.onError(wrapped as Error);
      }
    }
  );

  return () => {
    unsubUser();
    unsubProgress();
    unsubWordBank();
  };
}

export function subscribePublicCommunityPosts(
  onPosts: (posts: CommunityPost[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'communityPosts';
  return onSnapshot(
    query(collection(db, 'communityPosts'), where('visibility', '==', 'public')),
    (snapshot) => {
      const posts: CommunityPost[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        posts.push({
          id: data.id,
          category: data.category,
          title: data.title,
          arabicSnippet: data.arabicSnippet || undefined,
          author: data.authorName,
          authorLevel: data.authorLevel,
          createdAt: 'Tersinkron Cloud',
          body: data.body,
          replies: [],
        });
      });
      onPosts(posts);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped as Error);
      }
    }
  );
}
