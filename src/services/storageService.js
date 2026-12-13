import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  deleteUser,
  sendPasswordResetEmail,
} from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  increment,
} from 'firebase/firestore';
import { getFirebaseServices, requireFirebase } from './firebase';

const AI_SETTINGS_KEY = 'aib_ai_settings';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function mapFirebaseError(error) {
  const code = error?.code || '';
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  if (code === 'auth/weak-password') return 'Password must be at least 6 characters long.';
  if (code === 'auth/too-many-requests') return 'Too many failed attempts. Please wait a moment and try again.';
  if (code === 'auth/network-request-failed') return 'Network error while connecting to Firebase. Check your connection.';
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return 'Invalid email or password. Please check your credentials and try again.';
  }
  if (code === 'permission-denied') {
    return 'Firestore permission denied. In Firebase Console (interview-76b32) → Firestore Database → Rules, publish the rules from firestore.rules.';
  }
  if (code === 'unavailable') {
    return 'Cloud Firestore is temporarily unavailable. Please try again.';
  }
  return error?.message || 'An unexpected Firebase error occurred. Please try again.';
}

export function subscribeToAuth(callback) {
  const { configured, auth, db } = getFirebaseServices();
  if (!configured || !auth) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, async (fbUser) => {
    if (!fbUser) {
      callback(null);
      return;
    }

    const baseUser = {
      uid: fbUser.uid,
      name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Candidate',
      email: fbUser.email || '',
      createdAt: fbUser.metadata?.creationTime || new Date().toISOString(),
      totalInterviews: 0,
      provider: 'firebase',
    };

    try {
      if (db) {
        const profileRef = doc(db, 'users', fbUser.uid);
        const snap = await getDoc(profileRef);
        if (snap.exists()) {
          const data = snap.data();
          callback({
            ...baseUser,
            name: data.name || baseUser.name,
            email: data.email || baseUser.email,
            createdAt: data.createdAt || baseUser.createdAt,
            totalInterviews: typeof data.totalInterviews === 'number' ? data.totalInterviews : 0,
          });
          return;
        }
      }
    } catch (err) {
      console.warn('Could not load Firestore user profile on auth change:', err);
    }

    callback(baseUser);
  });
}

export async function signUpUser({ name, email, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = normalizeEmail(email);

  if (cleanName.length < 2) throw new Error('Full name must be at least 2 characters.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  const { auth, db } = requireFirebase();

  try {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    await updateProfile(cred.user, { displayName: cleanName });

    const createdAt = new Date().toISOString();
    const profileDoc = {
      uid: cred.user.uid,
      name: cleanName,
      email: cleanEmail,
      createdAt,
      totalInterviews: 0,
    };

    await setDoc(doc(db, 'users', cred.user.uid), profileDoc).catch(async (firestoreErr) => {
      try {
        await deleteUser(cred.user);
      } catch {
        // Ignore rollback failure
      }
      throw firestoreErr;
    });

    return {
      ...profileDoc,
      provider: 'firebase',
    };
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function loginUser({ email, password }) {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail || !password) {
    throw new Error('Please enter both your email and password.');
  }

  const { auth, db } = requireFirebase();

  try {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
    const userRef = doc(db, 'users', cred.user.uid);
    const snap = await getDoc(userRef);

    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: cred.user.uid,
        name: data.name || cred.user.displayName || cleanEmail.split('@')[0],
        email: data.email || cred.user.email,
        createdAt: data.createdAt || new Date().toISOString(),
        totalInterviews: typeof data.totalInterviews === 'number' ? data.totalInterviews : 0,
        provider: 'firebase',
      };
    }

    // Create missing profile doc for pre-existing Firebase Auth accounts
    const fallbackProfile = {
      uid: cred.user.uid,
      name: cred.user.displayName || cleanEmail.split('@')[0],
      email: cred.user.email || cleanEmail,
      createdAt: cred.user.metadata?.creationTime || new Date().toISOString(),
      totalInterviews: 0,
    };
    await setDoc(userRef, fallbackProfile);

    return {
      ...fallbackProfile,
      provider: 'firebase',
    };
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function logoutUser() {
  const { configured, auth } = getFirebaseServices();
  if (configured && auth) {
    await signOut(auth);
  }
}

export async function resetUserPassword(email) {
  const cleanEmail = normalizeEmail(email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address first to reset your password.');
  }
  const { auth } = requireFirebase();
  try {
    await sendPasswordResetEmail(auth, cleanEmail);
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function getUserProfile(uid) {
  const { db } = requireFirebase();
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data();
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function updateUserProfile(uid, { name }) {
  const cleanName = String(name || '').trim();
  if (cleanName.length < 2) {
    throw new Error('Full name must be at least 2 characters.');
  }

  const { auth, db } = requireFirebase();

  try {
    if (auth.currentUser && auth.currentUser.uid === uid) {
      await updateProfile(auth.currentUser, { displayName: cleanName });
    }
    const userRef = doc(db, 'users', uid);
    const existingSnap = await getDoc(userRef);
    if (existingSnap.exists()) {
      await updateDoc(userRef, { name: cleanName });
    } else {
      await setDoc(userRef, {
        uid,
        name: cleanName,
        email: auth.currentUser?.email || '',
        createdAt: auth.currentUser?.metadata?.creationTime || new Date().toISOString(),
        totalInterviews: 0,
      });
    }
    const updatedSnap = await getDoc(userRef);
    return updatedSnap.exists() ? updatedSnap.data() : { uid, name: cleanName };
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function saveInterviewResult(user, resultRecord) {
  if (!user?.uid) {
    throw new Error('You must be logged in to save interview results.');
  }

  const { db } = requireFirebase();

  const completedAt = resultRecord.completedAt || resultRecord.createdAt || new Date().toISOString();
  const questions = Array.isArray(resultRecord.questions)
    ? resultRecord.questions
    : (resultRecord.questionFeedback || []).map((q) => q.question);
  const answers = Array.isArray(resultRecord.answers)
    ? resultRecord.answers
    : (resultRecord.questionFeedback || []).map((q) => ({
        question: q.question,
        answer: q.userAnswer,
      }));

  const payload = {
    userId: user.uid,
    category: resultRecord.categoryName || resultRecord.category || 'Interview',
    categoryId: resultRecord.categoryId || 'general',
    categoryName: resultRecord.categoryName || resultRecord.category || 'Interview',
    questions,
    answers,
    totalQuestions: Number(resultRecord.totalQuestions ?? questions.length) || 0,
    completedQuestions: Number(resultRecord.completedQuestions ?? answers.length) || 0,
    totalScore: typeof resultRecord.overallScore === 'number' ? resultRecord.overallScore : null,
    overallScore: typeof resultRecord.overallScore === 'number' ? resultRecord.overallScore : null,
    feedback: resultRecord.evaluated
      ? {
          engine: resultRecord.engine || null,
          metrics: resultRecord.metrics || null,
          strongPoints: resultRecord.strongPoints || [],
          areasToImprove: resultRecord.areasToImprove || [],
          suggestions: resultRecord.suggestions || [],
          questionFeedback: resultRecord.questionFeedback || [],
        }
      : null,
    evaluated: Boolean(resultRecord.evaluated),
    engine: resultRecord.engine || null,
    metrics: resultRecord.metrics || null,
    strongPoints: resultRecord.strongPoints || [],
    areasToImprove: resultRecord.areasToImprove || [],
    suggestions: resultRecord.suggestions || [],
    questionFeedback: resultRecord.questionFeedback || [],
    completedAt,
    createdAt: completedAt,
    status: resultRecord.status || (resultRecord.evaluated ? 'completed' : 'awaiting_ai_evaluation'),
  };

  try {
    const docRef = await addDoc(collection(db, 'interviews'), payload);

    // Ensure user profile exists and increment totalInterviews
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      await updateDoc(userRef, { totalInterviews: increment(1) });
    } else {
      await setDoc(userRef, {
        uid: user.uid,
        name: user.name || 'Candidate',
        email: user.email || '',
        createdAt: new Date().toISOString(),
        totalInterviews: 1,
      });
    }

    return { ...payload, id: docRef.id };
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function updateInterviewEvaluation(user, interviewId, evaluation) {
  if (!user?.uid || !interviewId) {
    throw new Error('Missing user or interview ID.');
  }
  const { db } = requireFirebase();

  const updateData = {
    totalScore: evaluation.overallScore,
    overallScore: evaluation.overallScore,
    evaluated: true,
    engine: evaluation.engine,
    metrics: evaluation.metrics,
    strongPoints: evaluation.strongPoints,
    areasToImprove: evaluation.areasToImprove,
    suggestions: evaluation.suggestions,
    questionFeedback: evaluation.questionFeedback,
    feedback: {
      engine: evaluation.engine,
      metrics: evaluation.metrics,
      strongPoints: evaluation.strongPoints,
      areasToImprove: evaluation.areasToImprove,
      suggestions: evaluation.suggestions,
      questionFeedback: evaluation.questionFeedback,
    },
    status: 'completed',
  };

  try {
    const ref = doc(db, 'interviews', interviewId);
    await updateDoc(ref, updateData);
    const updated = await getDoc(ref);
    return { id: updated.id, ...updated.data() };
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function getUserInterviews(user) {
  if (!user?.uid) return [];
  const { configured, db } = getFirebaseServices();
  if (!configured || !db) return [];

  try {
    const q = query(collection(db, 'interviews'), where('userId', '==', user.uid));
    const snapshot = await getDocs(q);
    const rows = snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ...data,
        createdAt: data.completedAt || data.createdAt,
        overallScore:
          typeof data.overallScore === 'number'
            ? data.overallScore
            : typeof data.totalScore === 'number'
            ? data.totalScore
            : null,
        categoryName: data.categoryName || data.category || 'Interview',
      };
    });

    return rows.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function getInterviewById(interviewId) {
  const { db } = requireFirebase();
  try {
    const snap = await getDoc(doc(db, 'interviews', interviewId));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      id: snap.id,
      ...data,
      createdAt: data.completedAt || data.createdAt,
      overallScore:
        typeof data.overallScore === 'number'
          ? data.overallScore
          : typeof data.totalScore === 'number'
          ? data.totalScore
          : null,
      categoryName: data.categoryName || data.category || 'Interview',
    };
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export async function deleteInterviewById(user, interviewId) {
  if (!user?.uid || !interviewId) return;
  const { db } = requireFirebase();

  try {
    await deleteDoc(doc(db, 'interviews', interviewId));
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const currentCount = Number(userSnap.data()?.totalInterviews || 0);
      await updateDoc(userRef, { totalInterviews: Math.max(0, currentCount - 1) });
    }
  } catch (err) {
    throw new Error(mapFirebaseError(err));
  }
}

export function getAISettings() {
  const saved = readJson(AI_SETTINGS_KEY, {});
  return {
    provider:
      saved.provider ||
      (import.meta.env.VITE_GEMINI_API_KEY
        ? 'gemini'
        : import.meta.env.VITE_OPENAI_API_KEY
        ? 'openai'
        : 'gemini'),
    geminiApiKey: saved.geminiApiKey || import.meta.env.VITE_GEMINI_API_KEY || '',
    openaiApiKey: saved.openaiApiKey || import.meta.env.VITE_OPENAI_API_KEY || '',
  };
}

export function saveAISettings(settings) {
  writeJson(AI_SETTINGS_KEY, {
    provider: settings.provider || 'gemini',
    geminiApiKey: String(settings.geminiApiKey || '').trim(),
    openaiApiKey: String(settings.openaiApiKey || '').trim(),
  });
}
