import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  startAfter,
  Timestamp,
  where,
  writeBatch,
  type DocumentData,
  type Query,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import { sanitizeEmail, sanitizeSingleLine, sanitizeText, sanitizeUrl } from './sanitize';
import type {
  AppItem,
  FeedbackItem,
  FeedbackModerationStatus,
  FeedbackType,
  PublicFeedbackItem,
  UpdateItem,
} from '../types/studio';

function makeSafeId(prefix: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now()}-${randomPart}`.slice(0, 128);
}

function toIsoDate(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString().slice(0, 10);
  }
  if (typeof value === 'string' && value.length >= 10) {
    return value.slice(0, 10);
  }
  return new Date().toISOString().slice(0, 10);
}

function toSortMillis(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis();
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

/**
 * Verifies admin authority strictly server-side using Firestore Security Rules.
 * Only the two verified official admin emails pass `allow list` on `/admins`.
 * Zero personal admin emails are stored in client-side code.
 */
export async function checkServerAdminAccess(): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  try {
    await getDocs(query(collection(db, 'admins'), limit(1)));
    return true;
  } catch {
    return false;
  }
}

/**
 * Reads ONLY the sanitized, administrator-approved public projection `/publicFeedback`
 * (Option A: strictly 5 fields — appId, appName, rating, message, createdAt).
 * NEVER reads the private `/feedback` collection.
 */
export async function fetchApprovedFeedback(maxItems = 25): Promise<PublicFeedbackItem[]> {
  const path = 'publicFeedback';
  try {
    const q = query(
      collection(db, path),
      where('rating', 'in', [1, 2, 3, 4, 5]),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        appId: String(data.appId ?? 'general'),
        appName: String(data.appName ?? 'NS labz.in'),
        rating: Math.min(5, Math.max(1, Math.round(Number(data.rating ?? 5)))),
        message: String(data.message ?? ''),
        createdAt: toIsoDate(data.createdAt),
        _sort: toSortMillis(data.createdAt),
      };
    });
    return items
      .sort((a, b) => b._sort - a._sort)
      .map(({ _sort: _ignored, ...rest }) => rest);
  } catch (error) {
    // Gracefully show empty list if updated /publicFeedback rules are not yet deployed or offline
    console.warn('Could not load public feedback from Firestore:', error);
    return [];
  }
}

export async function fetchAllFeedbackForAdmin(maxItems = 100): Promise<FeedbackItem[]> {
  const path = 'feedback';
  try {
    const q = query(collection(db, path), limit(maxItems));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => {
      const data = d.data();
      const status = ['pending', 'approved', 'archived'].includes(String(data.status))
        ? (data.status as FeedbackModerationStatus)
        : 'pending';
      return {
        id: d.id,
        appId: String(data.appId ?? 'general'),
        appName: String(data.appName ?? 'NS labz.in'),
        authorUid: typeof data.authorUid === 'string' ? data.authorUid : undefined,
        authorName: String(data.authorName ?? ''),
        type: (['feedback', 'idea', 'bug'].includes(String(data.type))
          ? data.type
          : 'feedback') as FeedbackType,
        rating: Number(data.rating ?? 5),
        message: String(data.message ?? ''),
        status,
        createdAt: toIsoDate(data.createdAt),
        _sort: toSortMillis(data.createdAt),
      };
    });
    return items
      .sort((a, b) => b._sort - a._sort)
      .map(({ _sort: _ignored, ...rest }) => rest);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

/**
 * Submits feedback strictly matching firestore.rules & firebase-blueprint.json:
 * - Public visitors can submit WITHOUT logging in (`authorUid` included only if signed in)
 * - Strictly excludes `authorEmail` from public `/feedback` document (PII isolation)
 * - Enforces non-empty name/message, max 1000 chars, integer rating 1–5, server timestamps, `status: 'pending'`
 */
export async function submitFeedbackToFirestore(payload: {
  appId: string;
  appName: string;
  type: FeedbackType;
  rating: number;
  authorName: string;
  authorEmail?: string;
  message: string;
}): Promise<string> {
  const user = auth.currentUser;
  const feedbackId = makeSafeId('fb');
  const safeAppId = /^[a-zA-Z0-9_\-]+$/.test(payload.appId)
    ? payload.appId.slice(0, 128)
    : 'general';

  const cleanAuthorName = sanitizeSingleLine(payload.authorName, 80);
  const cleanMessage = sanitizeText(payload.message, 1000);
  const cleanAppName = sanitizeSingleLine(payload.appName, 120);
  const cleanRating = Math.min(5, Math.max(1, Math.round(Number(payload.rating) || 0)));

  if (
    cleanAuthorName.length < 2 ||
    cleanMessage.length < 10 ||
    cleanMessage.length > 1000 ||
    cleanRating < 1 ||
    cleanRating > 5
  ) {
    throw new Error('INVALID_FEEDBACK_PAYLOAD');
  }

  const docData: Record<string, unknown> = {
    appId: safeAppId,
    appName: cleanAppName.length >= 2 ? cleanAppName : 'NS labz.in',
    ...(user?.uid ? { authorUid: user.uid } : {}),
    authorName: cleanAuthorName,
    type: payload.type,
    rating: cleanRating,
    message: cleanMessage,
    status: 'pending' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const path = `feedback/${feedbackId}`;
  try {
    await setDoc(doc(db, 'feedback', feedbackId), docData);

    // Optional private email storage strictly isolated under /users/{uid}/private/info for signed-in users only
    if (user?.emailVerified && user.email) {
      const cleanEmail = sanitizeEmail(payload.authorEmail || user.email);
      if (cleanEmail && cleanEmail === user.email.toLowerCase()) {
        await setDoc(
          doc(db, 'users', user.uid, 'private', 'info'),
          {
            uid: user.uid,
            email: user.email,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        ).catch(() => {
          // Non-blocking private profile sync
        });
      }
    }
    return feedbackId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Atomically moderates a private `/feedback/{id}` document AND keeps `/publicFeedback/{id}`
 * strictly synchronized:
 * - 'approved': updates `/feedback/{id}` and publishes ONLY the 5 Option A fields to `/publicFeedback/{id}`
 * - 'archived' / 'pending': updates `/feedback/{id}` and removes `/publicFeedback/{id}`
 */
export async function moderateFeedbackInFirestore(
  id: string,
  status: FeedbackModerationStatus
): Promise<void> {
  const path = `feedback/${id}`;
  const privateRef = doc(db, 'feedback', id);
  const publicRef = doc(db, 'publicFeedback', id);
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(privateRef);
      if (!snap.exists()) {
        throw new Error('FEEDBACK_NOT_FOUND');
      }
      const src = snap.data();
      tx.update(privateRef, {
        status,
        updatedAt: serverTimestamp(),
      });
      if (status === 'approved') {
        tx.set(publicRef, {
          appId: src.appId,
          appName: src.appName,
          rating: src.rating,
          message: src.message,
          createdAt: src.createdAt,
        });
      } else {
        tx.delete(publicRef);
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Atomically deletes both private `/feedback/{id}` and its `/publicFeedback/{id}` projection
 * so no deleted feedback can ever remain visible publicly.
 */
export async function deleteFeedbackFromFirestore(id: string): Promise<void> {
  const path = `feedback/${id}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'feedback', id));
    batch.delete(doc(db, 'publicFeedback', id));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface ApprovedFeedbackSyncReport {
  totalApproved: number;
  alreadySynced: number;
  needSyncCount: number;
  orphanedPublicCount: number;
  scannedPages: number;
  truncated: boolean;
}

export interface ApprovedFeedbackSyncResult {
  syncedCount: number;
  removedOrphansCount: number;
  batchesCommitted: number;
  truncated: boolean;
}

function sameTimestamp(a: unknown, b: unknown): boolean {
  if (a instanceof Timestamp && b instanceof Timestamp) {
    return a.isEqual(b);
  }
  return false;
}

function isPublicProjectionSynced(
  privateData: Record<string, unknown>,
  publicData: Record<string, unknown> | undefined
): boolean {
  if (!publicData) return false;
  const keys = Object.keys(publicData);
  if (keys.length !== 5) return false;
  return (
    publicData.appId === privateData.appId &&
    publicData.appName === privateData.appName &&
    publicData.rating === privateData.rating &&
    publicData.message === privateData.message &&
    sameTimestamp(publicData.createdAt, privateData.createdAt)
  );
}

async function scanCollectionBounded(
  collectionPath: string,
  extraFilter: ReturnType<typeof where>,
  pageSize = 100,
  maxPages = 10
): Promise<{ docs: QueryDocumentSnapshot[]; scannedPages: number; truncated: boolean }> {
  const docs: QueryDocumentSnapshot<DocumentData>[] = [];
  let lastDoc: QueryDocumentSnapshot<DocumentData> | null = null;
  let scannedPages = 0;
  let truncated = false;

  for (let page = 0; page < maxPages; page++) {
    const q: Query<DocumentData> = lastDoc
      ? query(
          collection(db, collectionPath),
          extraFilter,
          orderBy(documentId()),
          startAfter(lastDoc),
          limit(pageSize)
        )
      : query(
          collection(db, collectionPath),
          extraFilter,
          orderBy(documentId()),
          limit(pageSize)
        );
    const snap: QuerySnapshot<DocumentData> = await getDocs(q);
    scannedPages++;
    docs.push(...snap.docs);
    if (snap.docs.length < pageSize) {
      break;
    }
    lastDoc = snap.docs[snap.docs.length - 1];
    if (page === maxPages - 1) {
      truncated = true;
    }
  }
  return { docs, scannedPages, truncated };
}

/**
 * Read-only admin preview comparing approved `/feedback` docs against `/publicFeedback`.
 * Writes NOTHING. Shows the exact report before committing any sync batch.
 */
export async function previewApprovedFeedbackSync(): Promise<ApprovedFeedbackSyncReport> {
  const path = 'feedback';
  try {
    const [approvedRes, publicRes] = await Promise.all([
      scanCollectionBounded('feedback', where('status', '==', 'approved')),
      scanCollectionBounded('publicFeedback', where('rating', 'in', [1, 2, 3, 4, 5])),
    ]);

    const publicById = new Map<string, Record<string, unknown>>(
      publicRes.docs.map((d) => [d.id, d.data()])
    );
    const approvedIds = new Set<string>();
    let alreadySynced = 0;
    let needSyncCount = 0;

    for (const d of approvedRes.docs) {
      approvedIds.add(d.id);
      if (isPublicProjectionSynced(d.data(), publicById.get(d.id))) {
        alreadySynced++;
      } else {
        needSyncCount++;
      }
    }

    let orphanedPublicCount = 0;
    // Skip orphan detection when the approved scan is truncated so valid approved docs
    // beyond the scan cap are never reported or removed as orphans.
    if (!approvedRes.truncated) {
      for (const pubDoc of publicRes.docs) {
        if (!approvedIds.has(pubDoc.id)) {
          orphanedPublicCount++;
        }
      }
    }

    return {
      totalApproved: approvedRes.docs.length,
      alreadySynced,
      needSyncCount,
      orphanedPublicCount,
      scannedPages: Math.max(approvedRes.scannedPages, publicRes.scannedPages),
      truncated: approvedRes.truncated || publicRes.truncated,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

/**
 * Admin-only one-time sync publishing approved `/feedback` records into `/publicFeedback`
 * in small atomic batches (default 10) to stay safely under Firestore's 20 cross-document
 * `getAfter()`/`existsAfter()` security rule access limit per batch commit.
 * NEVER modifies or deletes any private `/feedback` document.
 */
export async function syncApprovedFeedbackToPublic(
  batchSize = 10
): Promise<ApprovedFeedbackSyncResult> {
  const safeBatchSize = Math.min(10, Math.max(1, Math.floor(batchSize)));
  const path = 'publicFeedback';
  try {
    const [approvedRes, publicRes] = await Promise.all([
      scanCollectionBounded('feedback', where('status', '==', 'approved')),
      scanCollectionBounded('publicFeedback', where('rating', 'in', [1, 2, 3, 4, 5])),
    ]);

    const publicById = new Map<string, Record<string, unknown>>(
      publicRes.docs.map((d) => [d.id, d.data()])
    );
    const approvedIds = new Set<string>();
    const toPublish: QueryDocumentSnapshot[] = [];

    for (const d of approvedRes.docs) {
      approvedIds.add(d.id);
      if (!isPublicProjectionSynced(d.data(), publicById.get(d.id))) {
        toPublish.push(d);
      }
    }

    const orphansToRemove: string[] = [];
    // Skip orphan cleanup when approved feedback scan is truncated so valid approved docs
    // beyond the 1,000-record scan cap are NEVER mistakenly removed from /publicFeedback.
    if (!approvedRes.truncated) {
      for (const pubDoc of publicRes.docs) {
        if (!approvedIds.has(pubDoc.id)) {
          orphansToRemove.push(pubDoc.id);
        }
      }
    }

    let syncedCount = 0;
    let removedOrphansCount = 0;
    let batchesCommitted = 0;

    for (let i = 0; i < toPublish.length; i += safeBatchSize) {
      const chunk = toPublish.slice(i, i + safeBatchSize);
      const batch = writeBatch(db);
      for (const d of chunk) {
        const src = d.data();
        batch.set(doc(db, 'publicFeedback', d.id), {
          appId: src.appId,
          appName: src.appName,
          rating: src.rating,
          message: src.message,
          createdAt: src.createdAt,
        });
      }
      await batch.commit();
      syncedCount += chunk.length;
      batchesCommitted++;
    }

    for (let i = 0; i < orphansToRemove.length; i += safeBatchSize) {
      const chunk = orphansToRemove.slice(i, i + safeBatchSize);
      const batch = writeBatch(db);
      for (const id of chunk) {
        batch.delete(doc(db, 'publicFeedback', id));
      }
      await batch.commit();
      removedOrphansCount += chunk.length;
      batchesCommitted++;
    }

    return {
      syncedCount,
      removedOrphansCount,
      batchesCommitted,
      truncated: approvedRes.truncated || publicRes.truncated,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAppsFromFirestore(maxItems = 50): Promise<AppItem[] | null> {
  const path = 'apps';
  try {
    const snap = await getDocs(
      query(
        collection(db, path),
        where('status', 'in', ['live', 'beta', 'in_development', 'planned']),
        limit(maxItems)
      )
    );
    if (snap.empty) return null;
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        description: String(data.description ?? ''),
        categoryId: data.categoryId as AppItem['categoryId'],
        url: sanitizeUrl(String(data.url ?? 'https://nslabz.in/#apps')),
        status: data.status as AppItem['status'],
        version: typeof data.version === 'string' ? data.version : undefined,
        iconKey: typeof data.iconKey === 'string' ? (data.iconKey as AppItem['iconKey']) : 'default',
        isCustom: typeof data.isCustom === 'boolean' ? data.isCustom : false,
        createdAt: toIsoDate(data.createdAt),
        updatedAt: toIsoDate(data.updatedAt),
      };
    });
  } catch {
    return null;
  }
}

export async function createAppInFirestore(app: Omit<AppItem, 'createdAt' | 'updatedAt'>): Promise<void> {
  const safeId = /^[a-zA-Z0-9_\-]+$/.test(app.id) ? app.id.slice(0, 128) : makeSafeId('app');
  const path = `apps/${safeId}`;
  try {
    await setDoc(doc(db, 'apps', safeId), {
      name: sanitizeSingleLine(app.name, 100),
      description: sanitizeText(app.description, 1000),
      categoryId: app.categoryId,
      url: sanitizeUrl(app.url),
      status: app.status,
      ...(app.version ? { version: sanitizeSingleLine(app.version, 24) } : {}),
      iconKey: app.iconKey ?? 'default',
      isCustom: Boolean(app.isCustom),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteAppFromFirestore(id: string): Promise<void> {
  const path = `apps/${id}`;
  try {
    await deleteDoc(doc(db, 'apps', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUpdatesFromFirestore(maxItems = 50): Promise<UpdateItem[] | null> {
  const path = 'updates';
  try {
    const snap = await getDocs(
      query(
        collection(db, path),
        where('category', 'in', ['release', 'platform', 'roadmap']),
        limit(maxItems)
      )
    );
    if (snap.empty) return null;
    const items = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title ?? ''),
        summary: String(data.summary ?? ''),
        date: typeof data.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.date)
          ? data.date
          : toIsoDate(data.createdAt),
        category: data.category as UpdateItem['category'],
        isCustom: typeof data.isCustom === 'boolean' ? data.isCustom : false,
        _sort: toSortMillis(data.createdAt),
      };
    });
    return items
      .sort((a, b) => b._sort - a._sort)
      .map(({ _sort: _ignored, ...rest }) => rest);
  } catch {
    return null;
  }
}

export async function createUpdateInFirestore(update: UpdateItem): Promise<void> {
  const safeId = /^[a-zA-Z0-9_\-]+$/.test(update.id)
    ? update.id.slice(0, 128)
    : makeSafeId('upd');
  const path = `updates/${safeId}`;
  try {
    await setDoc(doc(db, 'updates', safeId), {
      title: sanitizeSingleLine(update.title, 160),
      summary: sanitizeText(update.summary, 1500),
      category: update.category,
      date: /^\d{4}-\d{2}-\d{2}$/.test(update.date)
        ? update.date
        : new Date().toISOString().slice(0, 10),
      isCustom: Boolean(update.isCustom),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteUpdateFromFirestore(id: string): Promise<void> {
  const path = `updates/${id}`;
  try {
    await deleteDoc(doc(db, 'updates', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePreferredLanguageIfSignedIn(preferredLanguage: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  try {
    await setDoc(
      doc(db, 'users', user.uid, 'private', 'info'),
      {
        uid: user.uid,
        email: user.email,
        preferredLanguage: preferredLanguage.slice(0, 10),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Non-blocking preference sync
  }
}
