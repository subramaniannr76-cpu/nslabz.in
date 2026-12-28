import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import type {
  AppCategory,
  AppItem,
  BrandProfile,
  ContactSubmission,
  FeedbackItem,
  FeedbackStatus,
  FeedbackType,
  UpdateEntry,
} from '../types';
import {
  INITIAL_APPS,
  INITIAL_BRAND_PROFILE,
  INITIAL_CATEGORIES,
  INITIAL_UPDATES,
} from '../data/seedData';
import {
  getFirebaseServices,
  isVerifiedAdminEmail,
  logFirestoreError,
  OperationType,
  stripUndefined,
} from '../lib/firebase';
import { createReferenceId } from '../lib/validation';

const STORAGE_KEYS = {
  apps: 'nslabz_preview_apps_v1',
  categories: 'nslabz_preview_categories_v1',
  updates: 'nslabz_preview_updates_v1',
  feedback: 'nslabz_preview_feedback_v1',
  contacts: 'nslabz_preview_contacts_v1',
  emblem: 'nslabz_preview_emblem_v1',
  brandProfile: 'nslabz_preview_brand_profile_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage write errors (quota / restricted iframe mode)
  }
}

function buildPublishedReviewPayload(item: FeedbackItem): Record<string, unknown> {
  // Explicitly omit authorEmail and adminNote so private info is never published.
  return stripUndefined({
    id: item.id,
    type: 'review',
    status: 'approved',
    createdAt: item.createdAt,
    appId: item.appId,
    categoryId: item.categoryId,
    isChildFocused: Boolean(item.isChildFocused),
    guardianConfirmed: Boolean(item.guardianConfirmed),
    authorName: item.authorName.trim().slice(0, 120),
    rating: item.rating,
    title: item.title.trim().slice(0, 200),
    message: item.message.trim().slice(0, 4000),
  });
}

export type NewFeedbackInput = {
  type: FeedbackType;
  appId?: string;
  categoryId?: string;
  isChildFocused: boolean;
  guardianConfirmed: boolean;
  authorName: string;
  authorEmail?: string;
  rating?: number;
  title: string;
  message: string;
  appVersion?: string;
  deviceInfo?: string;
  severity?: 'low' | 'medium' | 'high';
  stepsToReproduce?: string;
};

interface StoreContextValue {
  categories: AppCategory[];
  apps: AppItem[];
  updates: UpdateEntry[];
  feedback: FeedbackItem[];
  contacts: ContactSubmission[];
  emblemPreviewUrl: string | null;
  setEmblemPreviewUrl: (dataUrl: string | null) => void;
  brandProfile: BrandProfile;
  updateBrandProfile: (patch: Partial<BrandProfile>) => void;
  firebaseEnabled: boolean;
  authReady: boolean;
  adminUser: User | null;
  isAdminAuthenticated: boolean;
  submitFeedback: (input: NewFeedbackInput) => FeedbackItem;
  updateFeedbackStatus: (id: string, status: FeedbackStatus, adminNote?: string) => void;
  deleteFeedback: (id: string) => void;
  submitContact: (input: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => ContactSubmission;
  markContactReviewed: (id: string) => void;
  deleteContact: (id: string) => void;
  addApp: (app: Omit<AppItem, 'id' | 'updatedAt'>) => AppItem;
  updateApp: (id: string, patch: Partial<Omit<AppItem, 'id'>>) => void;
  deleteApp: (id: string) => void;
  addCategory: (cat: Omit<AppCategory, 'id' | 'displayOrder'>) => AppCategory;
  updateCategory: (id: string, patch: Partial<Omit<AppCategory, 'id'>>) => void;
  deleteCategory: (id: string) => boolean;
  addUpdate: (entry: Omit<UpdateEntry, 'id'>) => UpdateEntry;
  deleteUpdate: (id: string) => void;
  resetPreviewData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const firebaseServices = getFirebaseServices();
  const firebaseEnabled = Boolean(firebaseServices);

  const [authReady, setAuthReady] = useState(!firebaseEnabled);
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const isAdminAuthenticated = Boolean(
    adminUser && isVerifiedAdminEmail(adminUser.email, adminUser.emailVerified)
  );

  const [categories, setCategories] = useState<AppCategory[]>(() =>
    readStorage(STORAGE_KEYS.categories, INITIAL_CATEGORIES)
  );
  const [apps, setApps] = useState<AppItem[]>(() => {
    const stored = readStorage(STORAGE_KEYS.apps, INITIAL_APPS);
    const seedWoodcut = INITIAL_APPS.find((a) => a.id === 'app-woodcut-pro');
    const synced = seedWoodcut
      ? stored.map((item) =>
          item.id === 'app-woodcut-pro' &&
          ((item.status === 'coming_soon' && !item.appUrl) ||
            item.appUrl === 'https://woodcut-pro-2-0.ai.studio')
            ? { ...item, status: seedWoodcut.status, appUrl: seedWoodcut.appUrl }
            : item
        )
      : stored;

    const seedRoomPlanner = INITIAL_APPS.find((a) => a.id === 'app-room-planner');
    if (seedRoomPlanner && !synced.some((a) => a.id === 'app-room-planner')) {
      const woodcutIndex = synced.findIndex((a) => a.id === 'app-woodcut-pro');
      const insertAt = woodcutIndex >= 0 ? woodcutIndex + 1 : 0;
      const next = [...synced];
      next.splice(insertAt, 0, seedRoomPlanner);
      return next;
    }

    return synced;
  });
  const [updates, setUpdates] = useState<UpdateEntry[]>(() =>
    readStorage(STORAGE_KEYS.updates, INITIAL_UPDATES)
  );

  // Local preview stores (used when Firebase env vars are not configured)
  const [localFeedback, setLocalFeedback] = useState<FeedbackItem[]>(() =>
    readStorage(STORAGE_KEYS.feedback, [])
  );
  const [localContacts, setLocalContacts] = useState<ContactSubmission[]>(() =>
    readStorage(STORAGE_KEYS.contacts, [])
  );

  // Firestore-backed stores (used when Firebase env vars are configured)
  const [publishedReviews, setPublishedReviews] = useState<FeedbackItem[]>([]);
  const [adminFeedback, setAdminFeedback] = useState<FeedbackItem[]>([]);
  const [adminContacts, setAdminContacts] = useState<ContactSubmission[]>([]);

  const [emblemPreviewUrl, setEmblemPreviewUrlState] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.emblem, null)
  );
  const [brandProfile, setBrandProfile] = useState<BrandProfile>(() =>
    readStorage<BrandProfile>(STORAGE_KEYS.brandProfile, INITIAL_BRAND_PROFILE)
  );

  useEffect(() => writeStorage(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => writeStorage(STORAGE_KEYS.apps, apps), [apps]);
  useEffect(() => writeStorage(STORAGE_KEYS.updates, updates), [updates]);
  useEffect(() => writeStorage(STORAGE_KEYS.feedback, localFeedback), [localFeedback]);
  useEffect(() => writeStorage(STORAGE_KEYS.contacts, localContacts), [localContacts]);
  useEffect(() => writeStorage(STORAGE_KEYS.emblem, emblemPreviewUrl), [emblemPreviewUrl]);
  useEffect(() => writeStorage(STORAGE_KEYS.brandProfile, brandProfile), [brandProfile]);

  // Listen to Firebase Auth state changes when Firebase is configured
  useEffect(() => {
    if (!firebaseServices) return;
    const unsubscribe = onAuthStateChanged(firebaseServices.auth, (user) => {
      setAdminUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, [firebaseServices]);

  // Public listener for approved reviews (safe projection without authorEmail)
  useEffect(() => {
    if (!firebaseServices) return;
    const q = query(
      collection(firebaseServices.db, 'published_reviews'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows: FeedbackItem[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          return {
            id: typeof data.id === 'string' ? data.id : snap.id,
            type: 'review',
            status: 'approved',
            createdAt:
              typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString(),
            appId: typeof data.appId === 'string' ? data.appId : undefined,
            categoryId: typeof data.categoryId === 'string' ? data.categoryId : undefined,
            isChildFocused: Boolean(data.isChildFocused),
            guardianConfirmed: Boolean(data.guardianConfirmed),
            authorName: typeof data.authorName === 'string' ? data.authorName : 'Anonymous',
            rating: typeof data.rating === 'number' ? data.rating : undefined,
            title: typeof data.title === 'string' ? data.title : '',
            message: typeof data.message === 'string' ? data.message : '',
          };
        });
        setPublishedReviews(rows);
      },
      (error) => {
        logFirestoreError(error, OperationType.LIST, 'published_reviews');
      }
    );
    return unsubscribe;
  }, [firebaseServices]);

  // Admin-only listeners for full feedback queue and contact messages
  useEffect(() => {
    if (!firebaseServices || !isAdminAuthenticated) {
      setAdminFeedback([]);
      setAdminContacts([]);
      return;
    }

    const feedbackQuery = query(
      collection(firebaseServices.db, 'feedback'),
      orderBy('createdAt', 'desc'),
      limit(200)
    );
    const unsubscribeFeedback = onSnapshot(
      feedbackQuery,
      (snapshot) => {
        const rows: FeedbackItem[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          return {
            id: typeof data.id === 'string' ? data.id : snap.id,
            type: (data.type as FeedbackType) ?? 'general',
            status: (data.status as FeedbackStatus) ?? 'pending',
            createdAt:
              typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString(),
            appId: typeof data.appId === 'string' ? data.appId : undefined,
            categoryId: typeof data.categoryId === 'string' ? data.categoryId : undefined,
            isChildFocused: Boolean(data.isChildFocused),
            guardianConfirmed: Boolean(data.guardianConfirmed),
            authorName: typeof data.authorName === 'string' ? data.authorName : '',
            authorEmail: typeof data.authorEmail === 'string' ? data.authorEmail : undefined,
            rating: typeof data.rating === 'number' ? data.rating : undefined,
            title: typeof data.title === 'string' ? data.title : '',
            message: typeof data.message === 'string' ? data.message : '',
            appVersion: typeof data.appVersion === 'string' ? data.appVersion : undefined,
            deviceInfo: typeof data.deviceInfo === 'string' ? data.deviceInfo : undefined,
            severity:
              data.severity === 'low' || data.severity === 'medium' || data.severity === 'high'
                ? data.severity
                : undefined,
            stepsToReproduce:
              typeof data.stepsToReproduce === 'string' ? data.stepsToReproduce : undefined,
            adminNote: typeof data.adminNote === 'string' ? data.adminNote : undefined,
          };
        });
        setAdminFeedback(rows);
      },
      (error) => {
        logFirestoreError(error, OperationType.LIST, 'feedback');
      }
    );

    const contactsQuery = query(
      collection(firebaseServices.db, 'contact_messages'),
      orderBy('createdAt', 'desc'),
      limit(200)
    );
    const unsubscribeContacts = onSnapshot(
      contactsQuery,
      (snapshot) => {
        const rows: ContactSubmission[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          return {
            id: typeof data.id === 'string' ? data.id : snap.id,
            name: typeof data.name === 'string' ? data.name : '',
            email: typeof data.email === 'string' ? data.email : '',
            subject: typeof data.subject === 'string' ? data.subject : '',
            message: typeof data.message === 'string' ? data.message : '',
            createdAt:
              typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString(),
            status: data.status === 'reviewed' ? 'reviewed' : 'recorded_locally',
          };
        });
        setAdminContacts(rows);
      },
      (error) => {
        logFirestoreError(error, OperationType.LIST, 'contact_messages');
      }
    );

    return () => {
      unsubscribeFeedback();
      unsubscribeContacts();
    };
  }, [firebaseServices, isAdminAuthenticated]);

  const feedback = firebaseEnabled
    ? isAdminAuthenticated
      ? adminFeedback
      : publishedReviews
    : localFeedback;

  const contacts = firebaseEnabled
    ? isAdminAuthenticated
      ? adminContacts
      : []
    : localContacts;

  const setEmblemPreviewUrl = (dataUrl: string | null) => {
    setEmblemPreviewUrlState(dataUrl);
  };

  const updateBrandProfile = (patch: Partial<BrandProfile>) => {
    setBrandProfile((prev) => ({
      founderName: patch.founderName !== undefined ? patch.founderName.trim() : prev.founderName,
      founderNote: patch.founderNote !== undefined ? patch.founderNote.trim() : prev.founderNote,
    }));
  };

  /**
   * Public submissions are ALWAYS forced to status: 'pending'.
   * User feedback is never auto-published.
   */
  const submitFeedback = (input: NewFeedbackInput): FeedbackItem => {
    const safeMessage = input.message.trim().slice(0, 4000);
    const record: FeedbackItem = {
      id: createReferenceId('FBK'),
      ...input,
      authorName: input.authorName.trim().slice(0, 120),
      authorEmail: input.authorEmail?.trim().slice(0, 180) || undefined,
      title: input.title.trim().slice(0, 200),
      message: safeMessage,
      guardianConfirmed: input.isChildFocused ? Boolean(input.guardianConfirmed) : false,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    if (firebaseServices) {
      const payload = stripUndefined({
        ...record,
        status: 'pending',
      });
      void setDoc(doc(firebaseServices.db, 'feedback', record.id), payload).catch((error) => {
        logFirestoreError(error, OperationType.CREATE, `feedback/${record.id}`);
      });
      return record;
    }

    setLocalFeedback((prev) => [record, ...prev]);
    return record;
  };

  const updateFeedbackStatus = (id: string, status: FeedbackStatus, adminNote?: string) => {
    if (firebaseServices && isAdminAuthenticated) {
      const target = adminFeedback.find((item) => item.id === id);
      const patch = stripUndefined({
        status,
        adminNote: adminNote !== undefined ? adminNote : target?.adminNote,
      });

      void updateDoc(doc(firebaseServices.db, 'feedback', id), patch).catch((error) => {
        logFirestoreError(error, OperationType.UPDATE, `feedback/${id}`);
      });

      if (target && target.type === 'review') {
        const reviewRef = doc(firebaseServices.db, 'published_reviews', id);
        if (status === 'approved') {
          const updatedItem: FeedbackItem = {
            ...target,
            status,
            adminNote: adminNote !== undefined ? adminNote : target.adminNote,
          };
          void setDoc(reviewRef, buildPublishedReviewPayload(updatedItem)).catch((error) => {
            logFirestoreError(error, OperationType.WRITE, `published_reviews/${id}`);
          });
        } else {
          void deleteDoc(reviewRef).catch((error) => {
            logFirestoreError(error, OperationType.DELETE, `published_reviews/${id}`);
          });
        }
      }
      return;
    }

    setLocalFeedback((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status, adminNote: adminNote !== undefined ? adminNote : item.adminNote }
          : item
      )
    );
  };

  const deleteFeedback = (id: string) => {
    if (firebaseServices && isAdminAuthenticated) {
      const target = adminFeedback.find((item) => item.id === id);
      void deleteDoc(doc(firebaseServices.db, 'feedback', id)).catch((error) => {
        logFirestoreError(error, OperationType.DELETE, `feedback/${id}`);
      });
      if (target && target.type === 'review') {
        void deleteDoc(doc(firebaseServices.db, 'published_reviews', id)).catch((error) => {
          logFirestoreError(error, OperationType.DELETE, `published_reviews/${id}`);
        });
      }
      return;
    }

    setLocalFeedback((prev) => prev.filter((item) => item.id !== id));
  };

  const submitContact = (input: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): ContactSubmission => {
    const record: ContactSubmission = {
      id: createReferenceId('MSG'),
      name: input.name.trim().slice(0, 120),
      email: input.email.trim().slice(0, 180),
      subject: input.subject.trim().slice(0, 200),
      message: input.message.trim().slice(0, 4000),
      createdAt: new Date().toISOString(),
      status: 'recorded_locally',
    };

    if (firebaseServices) {
      // firestore.rules enforces status == 'new' for visitor-created contact_messages.
      const firestorePayload = {
        id: record.id,
        name: record.name,
        email: record.email,
        subject: record.subject,
        message: record.message,
        createdAt: record.createdAt,
        status: 'new',
      };
      void setDoc(doc(firebaseServices.db, 'contact_messages', record.id), firestorePayload).catch(
        (error) => {
          logFirestoreError(error, OperationType.CREATE, `contact_messages/${record.id}`);
        }
      );
      return record;
    }

    setLocalContacts((prev) => [record, ...prev]);
    return record;
  };

  const markContactReviewed = (id: string) => {
    if (firebaseServices && isAdminAuthenticated) {
      void updateDoc(doc(firebaseServices.db, 'contact_messages', id), {
        status: 'reviewed',
      }).catch((error) => {
        logFirestoreError(error, OperationType.UPDATE, `contact_messages/${id}`);
      });
      return;
    }

    setLocalContacts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'reviewed' } : item))
    );
  };

  const deleteContact = (id: string) => {
    if (firebaseServices && isAdminAuthenticated) {
      void deleteDoc(doc(firebaseServices.db, 'contact_messages', id)).catch((error) => {
        logFirestoreError(error, OperationType.DELETE, `contact_messages/${id}`);
      });
      return;
    }

    setLocalContacts((prev) => prev.filter((item) => item.id !== id));
  };

  const addApp = (app: Omit<AppItem, 'id' | 'updatedAt'>): AppItem => {
    const record: AppItem = {
      ...app,
      id: createReferenceId('APP').toLowerCase(),
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setApps((prev) => [record, ...prev]);
    return record;
  };

  const updateApp = (id: string, patch: Partial<Omit<AppItem, 'id'>>) => {
    setApps((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...patch, updatedAt: new Date().toISOString().slice(0, 10) }
          : item
      )
    );
  };

  const deleteApp = (id: string) => {
    setApps((prev) => prev.filter((item) => item.id !== id));
  };

  const addCategory = (cat: Omit<AppCategory, 'id' | 'displayOrder'>): AppCategory => {
    const id = cat.slug || createReferenceId('cat').toLowerCase();
    const record: AppCategory = {
      ...cat,
      id,
      displayOrder: categories.length + 1,
    };
    setCategories((prev) => [...prev, record]);
    return record;
  };

  const updateCategory = (id: string, patch: Partial<Omit<AppCategory, 'id'>>) => {
    setCategories((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const deleteCategory = (id: string): boolean => {
    const hasApps = apps.some((a) => a.categoryId === id);
    if (hasApps) return false;
    setCategories((prev) => prev.filter((item) => item.id !== id));
    return true;
  };

  const addUpdate = (entry: Omit<UpdateEntry, 'id'>): UpdateEntry => {
    const record: UpdateEntry = {
      ...entry,
      id: createReferenceId('UPD').toLowerCase(),
    };
    setUpdates((prev) => [record, ...prev]);
    return record;
  };

  const deleteUpdate = (id: string) => {
    setUpdates((prev) => prev.filter((item) => item.id !== id));
  };

  const resetPreviewData = () => {
    setCategories(INITIAL_CATEGORIES);
    setApps(INITIAL_APPS);
    setUpdates(INITIAL_UPDATES);
    setLocalFeedback([]);
    setLocalContacts([]);
    setEmblemPreviewUrlState(null);
    setBrandProfile(INITIAL_BRAND_PROFILE);
  };

  return (
    <StoreContext.Provider
      value={{
        categories,
        apps,
        updates,
        feedback,
        contacts,
        emblemPreviewUrl,
        setEmblemPreviewUrl,
        brandProfile,
        updateBrandProfile,
        firebaseEnabled,
        authReady,
        adminUser,
        isAdminAuthenticated,
        submitFeedback,
        updateFeedbackStatus,
        deleteFeedback,
        submitContact,
        markContactReviewed,
        deleteContact,
        addApp,
        updateApp,
        deleteApp,
        addCategory,
        updateCategory,
        deleteCategory,
        addUpdate,
        deleteUpdate,
        resetPreviewData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
