import React, { createContext, useContext, useEffect, useState } from 'react';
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
  const [feedback, setFeedback] = useState<FeedbackItem[]>(() =>
    readStorage(STORAGE_KEYS.feedback, [])
  );
  const [contacts, setContacts] = useState<ContactSubmission[]>(() =>
    readStorage(STORAGE_KEYS.contacts, [])
  );
  const [emblemPreviewUrl, setEmblemPreviewUrlState] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.emblem, null)
  );
  const [brandProfile, setBrandProfile] = useState<BrandProfile>(() =>
    readStorage<BrandProfile>(STORAGE_KEYS.brandProfile, INITIAL_BRAND_PROFILE)
  );

  useEffect(() => writeStorage(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => writeStorage(STORAGE_KEYS.apps, apps), [apps]);
  useEffect(() => writeStorage(STORAGE_KEYS.updates, updates), [updates]);
  useEffect(() => writeStorage(STORAGE_KEYS.feedback, feedback), [feedback]);
  useEffect(() => writeStorage(STORAGE_KEYS.contacts, contacts), [contacts]);
  useEffect(() => writeStorage(STORAGE_KEYS.emblem, emblemPreviewUrl), [emblemPreviewUrl]);
  useEffect(() => writeStorage(STORAGE_KEYS.brandProfile, brandProfile), [brandProfile]);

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
    const record: FeedbackItem = {
      id: createReferenceId('FBK'),
      ...input,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setFeedback((prev) => [record, ...prev]);
    return record;
  };

  const updateFeedbackStatus = (id: string, status: FeedbackStatus, adminNote?: string) => {
    setFeedback((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status, adminNote: adminNote !== undefined ? adminNote : item.adminNote }
          : item
      )
    );
  };

  const deleteFeedback = (id: string) => {
    setFeedback((prev) => prev.filter((item) => item.id !== id));
  };

  const submitContact = (input: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): ContactSubmission => {
    const record: ContactSubmission = {
      id: createReferenceId('MSG'),
      name: input.name.trim(),
      email: input.email.trim(),
      subject: input.subject.trim(),
      message: input.message.trim(),
      createdAt: new Date().toISOString(),
      status: 'recorded_locally',
    };
    setContacts((prev) => [record, ...prev]);
    return record;
  };

  const markContactReviewed = (id: string) => {
    setContacts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'reviewed' } : item))
    );
  };

  const deleteContact = (id: string) => {
    setContacts((prev) => prev.filter((item) => item.id !== id));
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
    setFeedback([]);
    setContacts([]);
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
