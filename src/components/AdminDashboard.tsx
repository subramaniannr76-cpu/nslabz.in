import { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  CheckCircle2,
  Database,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { INITIAL_APPS, INITIAL_UPDATES } from '../data/initialData';
import { auth, FIREBASE_META, googleProvider } from '../lib/firebase';
import {
  checkServerAdminAccess,
  createAppInFirestore,
  createUpdateInFirestore,
  deleteAppFromFirestore,
  deleteFeedbackFromFirestore,
  deleteUpdateFromFirestore,
  fetchAllFeedbackForAdmin,
  moderateFeedbackInFirestore,
  previewApprovedFeedbackSync,
  syncApprovedFeedbackToPublic,
  type ApprovedFeedbackSyncReport,
} from '../lib/firestoreService';
import { sanitizeSingleLine, sanitizeText, sanitizeUrl } from '../lib/sanitize';
import type {
  AdConfig,
  AppItem,
  AppReleaseStatus,
  CategoryId,
  FeedbackItem,
  FeedbackModerationStatus,
  StudioTranslations,
  UpdateItem,
} from '../types/studio';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  t: StudioTranslations;
  user: User | null;
  authReady: boolean;
  apps: AppItem[];
  updates: UpdateItem[];
  adConfig: AdConfig;
  onRefreshPublicData: () => Promise<void>;
  onUpdateAdConfig: (config: AdConfig) => void;
}

type AdminTab = 'feedback' | 'apps' | 'updates' | 'settings';

/**
 * Admin authorization is verified strictly server-side by Firestore Security Rules
 * via `checkServerAdminAccess()` (probing `/admins` allow list).
 * Zero personal admin emails are hardcoded or displayed in client-side code.
 */
export function AdminDashboard({
  isOpen,
  onClose,
  t,
  user,
  authReady,
  apps,
  updates,
  adConfig,
  onRefreshPublicData,
  onUpdateAdConfig,
}: AdminDashboardProps) {
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [isVerifiedAdmin, setIsVerifiedAdmin] = useState(false);
  const [authError, setAuthError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<AdminTab>('feedback');
  const [adminFeedback, setAdminFeedback] = useState<FeedbackItem[]>([]);
  const [syncReport, setSyncReport] = useState<ApprovedFeedbackSyncReport | null>(null);

  // New App form state
  const [appName, setAppName] = useState('');
  const [appUrl, setAppUrl] = useState('https://nslabz.in/#apps');
  const [appDesc, setAppDesc] = useState('');
  const [appCategory, setAppCategory] = useState<CategoryId>('everyday-utility');
  const [appStatus, setAppStatus] = useState<AppReleaseStatus>('beta');

  // New Update form state
  const [updTitle, setUpdTitle] = useState('');
  const [updSummary, setUpdSummary] = useState('');
  const [updCategory, setUpdCategory] = useState<UpdateItem['category']>('release');

  useEffect(() => {
    let active = true;
    async function verify() {
      if (!isOpen || !authReady) return;
      if (!user) {
        setIsVerifiedAdmin(false);
        setAdminFeedback([]);
        return;
      }
      setCheckingAdmin(true);
      setAuthError('');
      try {
        const allowed = await checkServerAdminAccess();
        if (!active) return;
        setIsVerifiedAdmin(allowed);
        if (allowed) {
          const items = await fetchAllFeedbackForAdmin(100);
          if (active) setAdminFeedback(items);
        } else {
          setAdminFeedback([]);
        }
      } catch {
        if (!active) return;
        setIsVerifiedAdmin(false);
        setAuthError(
          'Could not verify admin rules on Firestore. Ensure firestore.rules are deployed.'
        );
      } finally {
        if (active) setCheckingAdmin(false);
      }
    }
    verify();
    return () => {
      active = false;
    };
  }, [isOpen, authReady, user]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('auth/unauthorized-domain')) {
        setAuthError(
          'This domain is not yet authorized in Firebase Auth → Settings → Authorized domains.'
        );
      } else if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await signOut(auth);
      setIsVerifiedAdmin(false);
      setAdminFeedback([]);
      setActionMessage('');
    } finally {
      setBusy(false);
    }
  };

  const reloadAdminFeedback = async () => {
    setBusy(true);
    setAuthError('');
    try {
      const items = await fetchAllFeedbackForAdmin(100);
      setAdminFeedback(items);
      await onRefreshPublicData();
    } catch {
      setAuthError('Unable to load feedback from Firestore. Check rules deployment.');
    } finally {
      setBusy(false);
    }
  };

  const handleModerate = async (id: string, status: FeedbackModerationStatus) => {
    setBusy(true);
    setAuthError('');
    try {
      await moderateFeedbackInFirestore(id, status);
      setAdminFeedback((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      setSyncReport(null);
      await onRefreshPublicData();
      setActionMessage(`Feedback updated to ${status}.`);
    } catch {
      setAuthError('Firestore rejected feedback moderation.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteFb = async (id: string) => {
    setBusy(true);
    setAuthError('');
    try {
      await deleteFeedbackFromFirestore(id);
      setAdminFeedback((prev) => prev.filter((item) => item.id !== id));
      setSyncReport(null);
      await onRefreshPublicData();
      setActionMessage('Feedback deleted from Firestore.');
    } catch {
      setAuthError('Firestore rejected feedback deletion.');
    } finally {
      setBusy(false);
    }
  };

  const handlePreviewSync = async () => {
    setBusy(true);
    setAuthError('');
    setActionMessage('');
    try {
      const report = await previewApprovedFeedbackSync();
      setSyncReport(report);
    } catch {
      setAuthError(
        'Could not generate approved feedback sync report. Verify updated firestore.rules are deployed.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleRunSync = async () => {
    if (!syncReport) return;
    setBusy(true);
    setAuthError('');
    try {
      const result = await syncApprovedFeedbackToPublic(10);
      setSyncReport(null);
      await onRefreshPublicData();
      setActionMessage(
        `Synced ${result.syncedCount} approved item(s), removed ${result.removedOrphansCount} orphan(s) across ${result.batchesCommitted} batch(es).${result.truncated ? ' More records exist; re-run Preview Sync.' : ''}`
      );
    } catch {
      setAuthError(
        'Failed to sync approved feedback. Verify updated firestore.rules are deployed.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleCreateApp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeSingleLine(appName, 100);
    const cleanDesc = sanitizeText(appDesc, 1000);
    if (cleanName.length < 2 || cleanDesc.length < 10) {
      setAuthError('App name (2+ chars) and description (10+ chars) are required.');
      return;
    }
    setBusy(true);
    setAuthError('');
    try {
      await createAppInFirestore({
        id: `app-${Date.now()}`,
        name: cleanName,
        description: cleanDesc,
        categoryId: appCategory,
        url: sanitizeUrl(appUrl),
        status: appStatus,
        version: '1.0',
        iconKey: 'default',
        isCustom: true,
      });
      setAppName('');
      setAppDesc('');
      setAppUrl('https://nslabz.in/#apps');
      await onRefreshPublicData();
      setActionMessage('App added to Firestore.');
    } catch {
      setAuthError('Failed to save app to Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveApp = async (id: string) => {
    setBusy(true);
    setAuthError('');
    try {
      await deleteAppFromFirestore(id);
      await onRefreshPublicData();
      setActionMessage('App deleted from Firestore.');
    } catch {
      setAuthError('Failed to delete app from Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedApps = async () => {
    setBusy(true);
    setAuthError('');
    try {
      for (const app of INITIAL_APPS) {
        await createAppInFirestore(app);
      }
      await onRefreshPublicData();
      setActionMessage(`Synced ${INITIAL_APPS.length} default catalog apps to Firestore.`);
    } catch {
      setAuthError('Failed to sync default apps. Verify Firestore rules are deployed.');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = sanitizeSingleLine(updTitle, 160);
    const cleanSummary = sanitizeText(updSummary, 1500);
    if (cleanTitle.length < 3 || cleanSummary.length < 10) {
      setAuthError('Title (3+ chars) and summary (10+ chars) are required.');
      return;
    }
    setBusy(true);
    setAuthError('');
    try {
      await createUpdateInFirestore({
        id: `upd-${Date.now()}`,
        title: cleanTitle,
        summary: cleanSummary,
        category: updCategory,
        date: new Date().toISOString().slice(0, 10),
        isCustom: true,
      });
      setUpdTitle('');
      setUpdSummary('');
      await onRefreshPublicData();
      setActionMessage('Update published to Firestore.');
    } catch {
      setAuthError('Failed to save update to Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveUpdate = async (id: string) => {
    setBusy(true);
    setAuthError('');
    try {
      await deleteUpdateFromFirestore(id);
      await onRefreshPublicData();
      setActionMessage('Update deleted from Firestore.');
    } catch {
      setAuthError('Failed to delete update from Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedUpdates = async () => {
    setBusy(true);
    setAuthError('');
    try {
      for (const upd of INITIAL_UPDATES) {
        await createUpdateInFirestore(upd);
      }
      await onRefreshPublicData();
      setActionMessage(`Synced ${INITIAL_UPDATES.length} default updates to Firestore.`);
    } catch {
      setAuthError('Failed to sync default updates.');
    } finally {
      setBusy(false);
    }
  };

  const pendingCount = adminFeedback.filter((f) => f.status === 'pending').length;
  const approvedCount = adminFeedback.filter((f) => f.status === 'approved').length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.admin.title}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#060d1b] shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#e8c468]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-white">{t.admin.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                disabled={busy}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-700 px-3 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.nav.close}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Auth Gate — strictly enforced by Firestore Security Rules */}
        {!user || !isVerifiedAdmin ? (
          <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d4a843]/40 bg-[#d4a843]/10 text-[#e8c468]">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">{t.admin.gateTitle}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
              {t.admin.gateBody}
            </p>

            <div className="mt-4 w-full max-w-md rounded-xl border border-slate-800 bg-[#0a1426] p-3.5 text-xs text-slate-300">
              <p className="text-slate-400">
                {t.admin.cloudStatusLabel}:{' '}
                <span className="text-[#5eead4]">{t.admin.cloudConfigured}</span>
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                {FIREBASE_META.projectId}
              </p>
              {user && !checkingAdmin && (
                <p className="mt-2 text-amber-300">
                  Signed-in account is not authorized by Firestore Security Rules.
                </p>
              )}
              {checkingAdmin && (
                <p className="mt-2 text-[#2dd4bf]">Verifying admin permissions…</p>
              )}
              {authError && (
                <p className="mt-2 text-rose-400" role="alert">
                  {authError}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {!user && (
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={busy || !authReady}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#d4a843] px-5 text-xs font-semibold text-[#060d1b] transition-colors hover:bg-[#e8c468] disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Sign in with Google</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-700 px-5 text-xs font-medium text-slate-200 transition-colors hover:border-[#d4a843] hover:text-white"
              >
                {t.admin.cancel}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-3 border-b border-slate-800 bg-[#081020] px-6 py-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-800 bg-[#0a1426] p-3">
                <p className="text-[11px] text-slate-400">{t.admin.stats.totalApps}</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-white">{apps.length}</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0a1426] p-3">
                <p className="text-[11px] text-slate-400">{t.admin.stats.pendingFeedback}</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-[#e8c468]">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0a1426] p-3">
                <p className="text-[11px] text-slate-400">{t.admin.stats.approvedFeedback}</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-[#5eead4]">
                  {approvedCount}
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0a1426] p-3">
                <p className="text-[11px] text-slate-400">{t.admin.stats.updatesCount}</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-white">
                  {updates.length}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-6 py-2.5">
              <div className="flex flex-wrap gap-1.5">
                {(['feedback', 'apps', 'updates', 'settings'] as AdminTab[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setTab(id);
                      setAuthError('');
                      setActionMessage('');
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      tab === id
                        ? 'bg-[#14b8a6] text-[#04111d]'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {t.admin.tabs[id]}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={reloadAdminFeedback}
                disabled={busy}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 text-xs text-slate-300 hover:border-[#2dd4bf] hover:text-white"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>

            {(authError || actionMessage) && (
              <div className="border-b border-slate-800 bg-[#0a1426] px-6 py-2 text-xs">
                {authError && <p className="text-rose-400">{authError}</p>}
                {actionMessage && (
                  <p className="inline-flex items-center gap-1.5 text-[#5eead4]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{actionMessage}</span>
                  </p>
                )}
              </div>
            )}

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {tab === 'feedback' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#0a1426] p-3 text-xs">
                    <p className="text-slate-400">
                      Sync existing approved feedback to the public read-only collection (batches of 10, preview required first).
                    </p>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handlePreviewSync}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#d4a843]/60 px-3 text-xs font-medium text-[#e8c468] hover:bg-[#d4a843]/10 disabled:opacity-50"
                    >
                      <Database className="h-3.5 w-3.5" />
                      <span>Preview Approved Sync</span>
                    </button>
                  </div>

                  {syncReport && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#14b8a6]/40 bg-[#081020] p-3 text-xs">
                      <div className="space-y-0.5 text-slate-300">
                        <p>
                          Approved: <span className="font-mono text-white">{syncReport.totalApproved}</span>
                          {' · '}Already public: <span className="font-mono text-[#5eead4]">{syncReport.alreadySynced}</span>
                          {' · '}Need sync: <span className="font-mono text-[#e8c468]">{syncReport.needSyncCount}</span>
                          {' · '}Orphaned public: <span className="font-mono text-rose-300">{syncReport.orphanedPublicCount}</span>
                        </p>
                        {syncReport.truncated && (
                          <p className="text-[11px] text-amber-300">
                            Scan reached page cap ({syncReport.scannedPages} pages). Re-run preview after committing.
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={busy || (syncReport.needSyncCount === 0 && syncReport.orphanedPublicCount === 0)}
                          onClick={handleRunSync}
                          className="rounded-lg bg-[#14b8a6] px-3 py-1.5 text-xs font-semibold text-[#04111d] disabled:opacity-40"
                        >
                          Confirm Sync
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => setSyncReport(null)}
                          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                        >
                          {t.admin.cancel}
                        </button>
                      </div>
                    </div>
                  )}

                  {adminFeedback.length === 0 ? (
                    <p className="text-sm text-slate-400">
                      No feedback submissions found in Firestore yet.
                    </p>
                  ) : (
                    adminFeedback.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-xl border border-slate-800 bg-[#0a1426] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-[#2dd4bf]">{item.appName}</span>
                            <span className="text-slate-500">·</span>
                            <span className="text-slate-300">{item.authorName}</span>
                            <span className="text-slate-500">·</span>
                            <span className="font-mono text-[#e8c468]">{item.rating}/5</span>
                            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] uppercase text-slate-300">
                              {item.status}
                            </span>
                          </div>
                          <time className="font-mono text-[11px] text-slate-500">
                            {item.createdAt}
                          </time>
                        </div>
                        <p className="mt-2 text-sm text-slate-200">{item.message}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={busy || item.status === 'approved'}
                            onClick={() => handleModerate(item.id, 'approved')}
                            className="rounded-lg bg-[#14b8a6] px-3 py-1 text-xs font-semibold text-[#04111d] disabled:opacity-40"
                          >
                            {t.admin.approve}
                          </button>
                          <button
                            type="button"
                            disabled={busy || item.status === 'archived'}
                            onClick={() => handleModerate(item.id, 'archived')}
                            className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-[#d4a843] disabled:opacity-40"
                          >
                            {t.admin.archive}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleDeleteFb(item.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-900/70 px-3 py-1 text-xs text-rose-300 hover:bg-rose-950/50"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>{t.admin.delete}</span>
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              )}

              {tab === 'apps' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-slate-400">
                      Sync the 5 default catalog apps to Firestore so per-app feedback references validate.
                    </p>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleSeedApps}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#d4a843]/60 px-3 text-xs font-medium text-[#e8c468] hover:bg-[#d4a843]/10"
                    >
                      <Database className="h-3.5 w-3.5" />
                      <span>Sync Default Catalog ({INITIAL_APPS.length})</span>
                    </button>
                  </div>

                  <form
                    onSubmit={handleCreateApp}
                    className="grid gap-3 rounded-xl border border-slate-800 bg-[#0a1426] p-4 sm:grid-cols-2"
                  >
                    <input
                      type="text"
                      value={appName}
                      onChange={(e) => setAppName(e.target.value)}
                      placeholder={t.admin.appNamePlaceholder}
                      className="h-9 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white"
                    />
                    <input
                      type="url"
                      value={appUrl}
                      onChange={(e) => setAppUrl(e.target.value)}
                      placeholder={t.admin.appUrlPlaceholder}
                      className="h-9 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white"
                    />
                    <select
                      value={appCategory}
                      onChange={(e) => setAppCategory(e.target.value as CategoryId)}
                      className="h-9 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white"
                    >
                      <option value="everyday-utility">Everyday Utility</option>
                      <option value="kids-learning">Kids Learning</option>
                      <option value="room-planner">Room Planner</option>
                      <option value="woodcut-cnc">WoodCut CNC</option>
                      <option value="smart-systems">Smart Systems</option>
                    </select>
                    <select
                      value={appStatus}
                      onChange={(e) => setAppStatus(e.target.value as AppReleaseStatus)}
                      className="h-9 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white"
                    >
                      <option value="live">Live</option>
                      <option value="beta">Beta</option>
                      <option value="in_development">In Development</option>
                      <option value="planned">Planned</option>
                    </select>
                    <textarea
                      rows={2}
                      value={appDesc}
                      onChange={(e) => setAppDesc(e.target.value)}
                      placeholder={t.admin.appDescPlaceholder}
                      className="rounded-lg border border-slate-700 bg-[#060d1b] p-3 text-xs text-white sm:col-span-2"
                    />
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        disabled={busy}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#14b8a6] px-4 text-xs font-semibold text-[#04111d]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{t.admin.addApp}</span>
                      </button>
                    </div>
                  </form>

                  <div className="space-y-2">
                    {apps.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0a1426] px-4 py-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">{app.name}</p>
                          <p className="text-slate-400">
                            {app.id} · {app.status}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleRemoveApp(app.id)}
                          className="rounded border border-rose-900/70 px-2.5 py-1 text-rose-300 hover:bg-rose-950/50"
                        >
                          {t.admin.delete}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'updates' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-slate-400">
                      Publish studio updates directly to Firestore.
                    </p>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleSeedUpdates}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#d4a843]/60 px-3 text-xs font-medium text-[#e8c468] hover:bg-[#d4a843]/10"
                    >
                      <Database className="h-3.5 w-3.5" />
                      <span>Sync Default Updates ({INITIAL_UPDATES.length})</span>
                    </button>
                  </div>

                  <form
                    onSubmit={handleCreateUpdate}
                    className="space-y-3 rounded-xl border border-slate-800 bg-[#0a1426] p-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={updTitle}
                        onChange={(e) => setUpdTitle(e.target.value)}
                        placeholder={t.admin.updateTitlePlaceholder}
                        className="h-9 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white sm:col-span-2"
                      />
                      <select
                        value={updCategory}
                        onChange={(e) =>
                          setUpdCategory(e.target.value as UpdateItem['category'])
                        }
                        className="h-9 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white"
                      >
                        <option value="release">Release</option>
                        <option value="platform">Platform</option>
                        <option value="roadmap">Roadmap</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      value={updSummary}
                      onChange={(e) => setUpdSummary(e.target.value)}
                      placeholder={t.admin.updateSummaryPlaceholder}
                      className="w-full rounded-lg border border-slate-700 bg-[#060d1b] p-3 text-xs text-white"
                    />
                    <button
                      type="submit"
                      disabled={busy}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#14b8a6] px-4 text-xs font-semibold text-[#04111d]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{t.admin.addUpdate}</span>
                    </button>
                  </form>

                  <div className="space-y-2">
                    {updates.map((upd) => (
                      <div
                        key={upd.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0a1426] px-4 py-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">{upd.title}</p>
                          <p className="text-slate-400">
                            {upd.date} · {upd.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleRemoveUpdate(upd.id)}
                          className="rounded border border-rose-900/70 px-2.5 py-1 text-rose-300 hover:bg-rose-950/50"
                        >
                          {t.admin.delete}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'settings' && (
                <div className="space-y-4 text-xs">
                  <div className="rounded-xl border border-slate-800 bg-[#0a1426] p-4">
                    <h3 className="text-sm font-semibold text-white">Firebase Connection</h3>
                    <dl className="mt-2 space-y-1 font-mono text-slate-300">
                      <div>
                        <span className="text-slate-500">Project ID: </span>
                        {FIREBASE_META.projectId}
                      </div>
                      <div>
                        <span className="text-slate-500">Database ID: </span>
                        {FIREBASE_META.databaseId}
                      </div>
                      <div>
                        <span className="text-slate-500">Auth Domain: </span>
                        {FIREBASE_META.authDomain}
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#0a1426] p-4">
                    <h3 className="text-sm font-semibold text-white">{t.admin.adsHeading}</h3>
                    <p className="mt-1 text-slate-400">{t.admin.adsNote}</p>
                    <label className="mt-3 inline-flex items-center gap-2 text-slate-200">
                      <input
                        type="checkbox"
                        checked={adConfig.enabled}
                        onChange={(e) =>
                          onUpdateAdConfig({ ...adConfig, enabled: e.target.checked })
                        }
                      />
                      <span>{t.admin.adsEnabledLabel}</span>
                    </label>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#0a1426] p-4">
                    <h3 className="text-sm font-semibold text-white">{t.admin.domainHeading}</h3>
                    <p className="mt-1 text-slate-400">{t.admin.domainNote}</p>
                    <p className="mt-1 font-mono text-[#e8c468]">{SITE_CONFIG.domain}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
