import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Edit3,
  Lock,
  LogOut,
  Mail,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import {
  AUTHORIZED_ADMIN_EMAIL,
  getFirebaseEnvStatuses,
  getSetupChecklist,
  isFirebaseConfigured,
} from '../lib/firebaseConfig';
import { getFirebaseServices, isVerifiedAdminEmail } from '../lib/firebase';
import { formatIsoDate, isSafeHttpUrl, slugify } from '../lib/validation';
import type {
  AppCategory,
  AppItem,
  AppStatus,
  CategoryIconKey,
  FeedbackStatus,
  FeedbackType,
  MonetizationModel,
  UpdateCategory,
} from '../types';
import { CategoryIcon } from './CategoryIcon';
import { EmblemPlaceholder } from './EmblemPlaceholder';
import { LanguageQualityPanel } from './LanguageQualityPanel';

interface AdminDashboardProps {
  onBack: () => void;
}

type AdminTab = 'apps' | 'categories' | 'feedback' | 'updates' | 'messages' | 'languages' | 'setup';

const ICON_OPTIONS: Array<{ value: CategoryIconKey; label: string }> = [
  { value: 'saw', label: 'Cutting / WoodCut' },
  { value: 'ruler', label: 'Ruler / Calculator' },
  { value: 'blocks', label: 'Early Learning Blocks' },
  { value: 'book', label: 'Book / Study' },
  { value: 'cpu', label: 'Electronics / Arduino' },
  { value: 'wrench', label: 'Repair / Wrench' },
  { value: 'sliders', label: 'Remote / Utility' },
  { value: 'grid', label: 'General Grid' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const { language, t } = useLanguage();
  const store = useStore();

  const firebaseReady = isFirebaseConfigured();
  const envStatuses = getFirebaseEnvStatuses();
  const setupChecklist = getSetupChecklist();

  // Explicit opt-in sandbox preview only — NEVER treated or labeled as authenticated login.
  const [previewMode, setPreviewMode] = useState(false);
  const [authEmail, setAuthEmail] = useState(AUTHORIZED_ADMIN_EMAIL);
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('apps');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleAdminSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const services = getFirebaseServices();
    if (!services) return;
    setAuthError('');
    setVerificationSent(false);

    const trimmedEmail = authEmail.trim();
    if (trimmedEmail.toLowerCase() !== AUTHORIZED_ADMIN_EMAIL.toLowerCase()) {
      setAuthError(`Access is restricted strictly to ${AUTHORIZED_ADMIN_EMAIL}.`);
      return;
    }
    if (!authPassword) {
      setAuthError('Please enter your administrator password.');
      return;
    }

    setAuthBusy(true);
    try {
      const cred = await signInWithEmailAndPassword(services.auth, trimmedEmail, authPassword);
      if (!isVerifiedAdminEmail(cred.user.email, cred.user.emailVerified)) {
        if (cred.user.email?.toLowerCase() !== AUTHORIZED_ADMIN_EMAIL.toLowerCase()) {
          await signOut(services.auth);
          setAuthError(`Access is restricted strictly to ${AUTHORIZED_ADMIN_EMAIL}.`);
        } else {
          setAuthError(
            `Please verify ${AUTHORIZED_ADMIN_EMAIL} first. Click "Send verification email" below, verify your inbox, then sign in again.`
          );
        }
        return;
      }
      setAuthPassword('');
      notify('Signed in as verified administrator.');
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthError('Invalid email or password.');
      } else if (code === 'auth/too-many-requests') {
        setAuthError('Too many failed attempts. Please wait a moment and try again.');
      } else {
        setAuthError('Unable to sign in. Confirm Email/Password auth is enabled in Firebase.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSendVerification = async () => {
    const services = getFirebaseServices();
    const user = services?.auth.currentUser;
    if (!user) return;
    try {
      await sendEmailVerification(user);
      setVerificationSent(true);
      setAuthError('');
    } catch {
      setAuthError('Could not send verification email right now. Please try again shortly.');
    }
  };

  const handleAdminSignOut = async () => {
    const services = getFirebaseServices();
    if (!services) return;
    try {
      await signOut(services.auth);
      setPreviewMode(false);
      setAuthPassword('');
      setAuthError('');
      setVerificationSent(false);
    } catch {
      notify('Unable to sign out right now.');
    }
  };

  // Apps form state
  const [showAppForm, setShowAppForm] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [appName, setAppName] = useState('');
  const [appCategoryId, setAppCategoryId] = useState(store.categories[0]?.id ?? 'woodcut-pro');
  const [appIcon, setAppIcon] = useState<CategoryIconKey>('grid');
  const [appShortDesc, setAppShortDesc] = useState('');
  const [appFullDesc, setAppFullDesc] = useState('');
  const [appVersion, setAppVersion] = useState('');
  const [appReleaseDate, setAppReleaseDate] = useState('');
  const [appStatus, setAppStatus] = useState<AppStatus>('coming_soon');
  const [appUrl, setAppUrl] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [appPlatforms, setAppPlatforms] = useState('Web');
  const [appFeaturesText, setAppFeaturesText] = useState('');
  const [appChildFocused, setAppChildFocused] = useState(false);
  const [appMonetization, setAppMonetization] = useState<MonetizationModel>('free');
  const [appFormError, setAppFormError] = useState('');

  // Quick version bump modal state
  const [versionApp, setVersionApp] = useState<AppItem | null>(null);
  const [nextVersion, setNextVersion] = useState('');
  const [nextReleaseDate, setNextReleaseDate] = useState('');
  const [nextAppStatus, setNextAppStatus] = useState<AppStatus>('in_testing');
  const [versionNote, setVersionNote] = useState('');
  const [publishVersionAnnouncement, setPublishVersionAnnouncement] = useState(true);

  // Categories form state
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catIcon, setCatIcon] = useState<CategoryIconKey>('grid');
  const [catChildFocused, setCatChildFocused] = useState(false);
  const [catAgeRange, setCatAgeRange] = useState('');
  const [catError, setCatError] = useState('');

  // Feedback filter
  const [feedbackFilter, setFeedbackFilter] = useState<'all' | FeedbackType>('all');

  // Updates publisher form state
  const [updType, setUpdType] = useState<UpdateCategory>('announcement');
  const [updTitle, setUpdTitle] = useState('');
  const [updSummary, setUpdSummary] = useState('');
  const [updDate, setUpdDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [updAppId, setUpdAppId] = useState('');
  const [updVersion, setUpdVersion] = useState('');
  const [updIsDemo, setUpdIsDemo] = useState(false);
  const [updError, setUpdError] = useState('');

  // Emblem preview file upload
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [emblemError, setEmblemError] = useState('');

  // Optional founder details (left blank by default)
  const [founderNameInput, setFounderNameInput] = useState(store.brandProfile.founderName);
  const [founderNoteInput, setFounderNoteInput] = useState(store.brandProfile.founderNote);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const pendingFeedbackCount = useMemo(
    () => store.feedback.filter((f) => f.status === 'pending').length,
    [store.feedback]
  );

  const filteredFeedback = useMemo(() => {
    if (feedbackFilter === 'all') return store.feedback;
    return store.feedback.filter((f) => f.type === feedbackFilter);
  }, [store.feedback, feedbackFilter]);

  // --- App handlers ---
  const openCreateApp = () => {
    setEditingAppId(null);
    setAppName('');
    setAppCategoryId(store.categories[0]?.id ?? 'woodcut-pro');
    setAppIcon('grid');
    setAppShortDesc('');
    setAppFullDesc('');
    setAppVersion('');
    setAppReleaseDate('');
    setAppStatus('coming_soon');
    setAppUrl('');
    setDownloadUrl('');
    setAppPlatforms('Web');
    setAppFeaturesText('');
    setAppChildFocused(false);
    setAppMonetization('free');
    setAppFormError('');
    setShowAppForm(true);
  };

  const openEditApp = (app: AppItem) => {
    setEditingAppId(app.id);
    setAppName(app.name);
    setAppCategoryId(app.categoryId);
    setAppIcon(app.icon);
    setAppShortDesc(app.shortDescription);
    setAppFullDesc(app.fullDescription);
    setAppVersion(app.version);
    setAppReleaseDate(app.releaseDate);
    setAppStatus(app.status);
    setAppUrl(app.appUrl);
    setDownloadUrl(app.downloadUrl);
    setAppPlatforms(app.platforms.join(', '));
    setAppFeaturesText(app.features.join('\n'));
    setAppChildFocused(app.isChildFocused);
    setAppMonetization(app.monetization.model);
    setAppFormError('');
    setShowAppForm(true);
  };

  const handleSaveApp = (event: React.FormEvent) => {
    event.preventDefault();
    if (!appName.trim() || !appShortDesc.trim()) {
      setAppFormError('Application name and short description are required.');
      return;
    }
    if (appUrl.trim() && !isSafeHttpUrl(appUrl)) {
      setAppFormError('App URL must begin with https:// or http://.');
      return;
    }
    if (downloadUrl.trim() && !isSafeHttpUrl(downloadUrl)) {
      setAppFormError('Download URL must begin with https:// or http://.');
      return;
    }

    const features = appFeaturesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const platforms = appPlatforms
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const payload: Omit<AppItem, 'id' | 'updatedAt'> = {
      name: appName.trim(),
      categoryId: appCategoryId,
      icon: appIcon,
      shortDescription: appShortDesc.trim(),
      fullDescription: appFullDesc.trim() || appShortDesc.trim(),
      version: appVersion.trim(),
      releaseDate: appReleaseDate.trim(),
      status: appStatus,
      appUrl: appUrl.trim(),
      downloadUrl: downloadUrl.trim(),
      features,
      platforms: platforms.length > 0 ? platforms : ['Web'],
      screenshots: editingAppId
        ? store.apps.find((a) => a.id === editingAppId)?.screenshots ?? []
        : [],
      isChildFocused: appChildFocused,
      monetization: {
        model: appMonetization,
        adsEnabled: false,
        premiumEnabled: false,
      },
    };

    if (editingAppId) {
      store.updateApp(editingAppId, payload);
      notify(`Updated "${payload.name}" in local preview.`);
    } else {
      store.addApp(payload);
      notify(`Added "${payload.name}" to local preview.`);
    }
    setShowAppForm(false);
    setEditingAppId(null);
  };

  const openVersionModal = (app: AppItem) => {
    setVersionApp(app);
    setNextVersion(app.version || '1.0.0');
    setNextReleaseDate(app.releaseDate || new Date().toISOString().slice(0, 10));
    setNextAppStatus(app.status);
    setVersionNote('');
    setPublishVersionAnnouncement(true);
  };

  const handleSaveVersion = (event: React.FormEvent) => {
    event.preventDefault();
    if (!versionApp || !nextVersion.trim()) return;
    store.updateApp(versionApp.id, {
      version: nextVersion.trim(),
      releaseDate: nextReleaseDate.trim(),
      status: nextAppStatus,
    });
    if (publishVersionAnnouncement) {
      store.addUpdate({
        type: nextAppStatus === 'released' ? 'new_release' : 'version_update',
        title: `${versionApp.name} updated to ${nextVersion.trim()}`,
        summary:
          versionNote.trim() ||
          `Version updated to ${nextVersion.trim()} (${nextAppStatus.replace('_', ' ')}).`,
        date: nextReleaseDate.trim() || new Date().toISOString().slice(0, 10),
        relatedAppId: versionApp.id,
        version: nextVersion.trim(),
        isDemonstration: false,
      });
    }
    notify(`Updated version of "${versionApp.name}" to ${nextVersion.trim()}.`);
    setVersionApp(null);
  };

  // --- Category handlers ---
  const startEditCategory = (cat: AppCategory) => {
    setEditingCategoryId(cat.id);
    setCatName(cat.name);
    setCatDesc(cat.description);
    setCatIcon(cat.icon);
    setCatChildFocused(cat.isChildFocused);
    setCatAgeRange(cat.ageRange ?? '');
    setCatError('');
  };

  const resetCategoryForm = () => {
    setEditingCategoryId(null);
    setCatName('');
    setCatDesc('');
    setCatIcon('grid');
    setCatChildFocused(false);
    setCatAgeRange('');
    setCatError('');
  };

  const handleSaveCategory = (event: React.FormEvent) => {
    event.preventDefault();
    if (!catName.trim() || !catDesc.trim()) {
      setCatError('Category name and description are required.');
      return;
    }
    if (editingCategoryId) {
      store.updateCategory(editingCategoryId, {
        name: catName.trim(),
        description: catDesc.trim(),
        icon: catIcon,
        isChildFocused: catChildFocused,
        ageRange: catChildFocused ? catAgeRange.trim() || undefined : undefined,
      });
      notify(`Updated category "${catName.trim()}".`);
    } else {
      const slug = slugify(catName);
      store.addCategory({
        slug,
        name: catName.trim(),
        description: catDesc.trim(),
        icon: catIcon,
        isChildFocused: catChildFocused,
        ageRange: catChildFocused ? catAgeRange.trim() || undefined : undefined,
      });
      notify(`Created category "${catName.trim()}".`);
    }
    resetCategoryForm();
  };

  const handleDeleteCategory = (cat: AppCategory) => {
    const ok = store.deleteCategory(cat.id);
    if (!ok) {
      setCatError(`Move or delete apps assigned to "${cat.name}" before removing this category.`);
      return;
    }
    setCatError('');
    notify(`Removed category "${cat.name}".`);
  };

  // --- Updates publisher ---
  const handlePublishUpdate = (event: React.FormEvent) => {
    event.preventDefault();
    if (!updTitle.trim() || !updSummary.trim()) {
      setUpdError('Title and summary are required.');
      return;
    }
    store.addUpdate({
      type: updType,
      title: updTitle.trim(),
      summary: updSummary.trim(),
      date: updDate || new Date().toISOString().slice(0, 10),
      relatedAppId: updAppId || undefined,
      version: updVersion.trim() || undefined,
      isDemonstration: updIsDemo,
    });
    setUpdTitle('');
    setUpdSummary('');
    setUpdAppId('');
    setUpdVersion('');
    setUpdIsDemo(false);
    setUpdError('');
    notify('Published entry to Latest Updates (local preview).');
  };

  // --- Emblem local file preview ---
  const handleEmblemFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/svg+xml', 'image/webp', 'image/jpeg'].includes(file.type)) {
      setEmblemError('Please upload a PNG, SVG, WebP, or JPEG image.');
      return;
    }
    if (file.size > 1_500_000) {
      setEmblemError('Please choose an image smaller than 1.5 MB for local preview.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        store.setEmblemPreviewUrl(reader.result);
        setEmblemError('');
        notify('Official emblem preview applied in this browser.');
      }
    };
    reader.readAsDataURL(file);
  };

  const getAppName = (id?: string) => store.apps.find((a) => a.id === id)?.name ?? '—';
  const getCategoryName = (id?: string) => store.categories.find((c) => c.id === id)?.name ?? '—';

  const statusTone = (status: FeedbackStatus) => {
    switch (status) {
      case 'approved':
      case 'resolved':
        return 'text-[#0E6245]';
      case 'rejected':
        return 'text-[#9F1239]';
      case 'planned':
        return 'text-[#1E40AF]';
      default:
        return 'text-[#856522]';
    }
  };

  // --- SECURITY GATE (shown before authenticated login or local UI preview) ---
  if (!store.isAdminAuthenticated && !previewMode) {
    const awaitingVerification = Boolean(
      store.adminUser &&
        store.adminUser.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL.toLowerCase() &&
        !store.adminUser.emailVerified
    );

    return (
      <section className="min-h-[75vh] bg-[#F5F6F8] py-14 lg:py-20">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#46556B] transition-colors hover:text-[#071426] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{t.nav.backToSite}</span>
          </button>

          <div className="mt-6 rounded-lg border border-[#DCE1E8] bg-white p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#071426] text-[#D4AF62]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#071426]">{t.admin.title}</h1>
                <p className="text-xs text-[#607085]">{t.admin.subtitle}</p>
              </div>
            </div>

            {!firebaseReady && (
              <div className="mt-7 rounded-md border border-[#D4AF62] bg-[#F5F6F8] p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#856522]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-sm font-semibold text-[#071426]">
                      {t.admin.notConfiguredTitle}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334257]">
                      {t.admin.notConfiguredBody}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <dl className="mt-6 border-y border-[#ECEFF3] py-4 text-sm">
              <dt className="text-xs font-medium text-[#607085]">
                {t.admin.authorizedEmailLabel}
              </dt>
              <dd className="mt-1 font-mono font-medium text-[#071426]">
                {AUTHORIZED_ADMIN_EMAIL}
              </dd>
            </dl>

            {firebaseReady ? (
              <form onSubmit={handleAdminSignIn} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-login-email"
                    className="block text-xs font-medium text-[#071426]"
                  >
                    Administrator Email
                  </label>
                  <input
                    id="admin-login-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="mt-1 h-11 w-full rounded-md border border-[#DCE1E8] px-3 text-sm text-[#071426] focus:border-[#071426] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="admin-login-password"
                    className="block text-xs font-medium text-[#071426]"
                  >
                    Password
                  </label>
                  <input
                    id="admin-login-password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="mt-1 h-11 w-full rounded-md border border-[#DCE1E8] px-3 text-sm text-[#071426] focus:border-[#071426] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p role="alert" className="text-xs font-medium text-[#9F1239]">
                    {authError}
                  </p>
                )}
                {verificationSent && (
                  <p role="status" className="text-xs font-medium text-[#0E6245]">
                    Verification email sent to {AUTHORIZED_ADMIN_EMAIL}. Verify it and sign in again.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#071426] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C1F3A] disabled:opacity-60 cursor-pointer"
                  >
                    {authBusy ? 'Signing in…' : 'Sign In'}
                  </button>

                  {awaitingVerification && (
                    <>
                      <button
                        type="button"
                        onClick={handleSendVerification}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D4AF62] bg-white px-4 py-2.5 text-sm font-semibold text-[#856522] hover:bg-[#F5F6F8] cursor-pointer"
                      >
                        Send verification email
                      </button>
                      <button
                        type="button"
                        onClick={handleAdminSignOut}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#DCE1E8] bg-white px-4 py-2.5 text-sm font-medium text-[#334257] hover:bg-[#F5F6F8] cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </>
                  )}
                </div>
              </form>
            ) : (
              <>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#071426] px-5 py-2.5 text-sm font-semibold text-white opacity-50 cursor-not-allowed"
                  >
                    {t.admin.providerSignInBtn}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewMode(true)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#071426] bg-white px-5 py-2.5 text-sm font-semibold text-[#071426] transition-colors hover:bg-[#F5F6F8] cursor-pointer"
                  >
                    {t.admin.openPreviewBtn}
                  </button>
                </div>

                <p className="mt-3 text-xs text-[#607085]">
                  Opening the local preview lets you inspect workflows and test feedback moderation in
                  this browser only. It does not simulate a password login or publish changes for other
                  visitors.
                </p>
              </>
            )}

            {/* Quick view of required configuration items */}
            <div className="mt-9 border-t border-[#DCE1E8] pt-7">
              <h2 className="font-display text-sm font-semibold text-[#071426]">
                Remaining production setup requirements
              </h2>
              <ol className="mt-4 space-y-4">
                {setupChecklist.map((item) => (
                  <li key={item.step} className="text-sm text-[#334257]">
                    <p className="font-medium text-[#071426]">
                      <span className="me-2 font-mono text-xs tabular-nums text-[#856522]">
                        {item.step}
                      </span>
                      {item.title}
                    </p>
                    <p className="mt-1 ps-7 text-xs leading-relaxed text-[#46556B]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // --- LOCAL INTERFACE PREVIEW WORKSPACE ---
  const navTabs: Array<{ id: AdminTab; label: string; count?: number }> = [
    { id: 'apps', label: 'Applications', count: store.apps.length },
    { id: 'categories', label: 'Categories', count: store.categories.length },
    { id: 'feedback', label: 'Feedback', count: pendingFeedbackCount },
    { id: 'updates', label: 'Updates', count: store.updates.length },
    { id: 'messages', label: 'Contact', count: store.contacts.length },
    { id: 'languages', label: 'Language Quality', count: 20 },
    { id: 'setup', label: 'Emblem & Setup' },
  ];

  return (
    <section dir="ltr" className="min-h-[80vh] bg-[#F5F6F8] pb-20">
      {/* Authenticated or preview status bar */}
      <div className="border-b border-[#D4AF62]/50 bg-[#0C1F3A] text-[#F1F5F9]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
          <div className="flex items-center gap-2">
            {store.isAdminAuthenticated ? (
              <>
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF62]" aria-hidden="true" />
                <span>
                  Signed in as <strong>{store.adminUser?.email}</strong> — Cloud Firestore live sync
                  active for Feedback, Published Reviews, and Contact Messages.
                </span>
              </>
            ) : (
              <>
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#D4AF62]" aria-hidden="true" />
                <span>{t.admin.previewBanner}</span>
              </>
            )}
          </div>
          {store.isAdminAuthenticated ? (
            <button
              type="button"
              onClick={handleAdminSignOut}
              className="inline-flex items-center gap-1.5 font-semibold text-[#D4AF62] underline underline-offset-4 hover:text-[#E0C27D] whitespace-nowrap cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPreviewMode(false)}
              className="font-semibold text-[#D4AF62] underline underline-offset-4 hover:text-[#E0C27D] whitespace-nowrap cursor-pointer"
            >
              {t.admin.exitPreviewBtn}
            </button>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#46556B] hover:text-[#071426] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.backToSite}</span>
            </button>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#071426] sm:text-3xl">
              NS Labz.in Administrator Workspace
            </h1>
            <p className="mt-1 text-xs text-[#607085]">
              Target admin identity: <span className="font-mono text-[#071426]">{AUTHORIZED_ADMIN_EMAIL}</span>
            </p>
          </div>

          {statusMessage && (
            <div
              role="status"
              className="inline-flex items-center gap-2 rounded-md border border-[#0E6245]/30 bg-white px-4 py-2 text-xs font-medium text-[#0E6245]"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>

        {/* Summary row */}
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
            <p className="text-xs text-[#607085]">Catalog Applications</p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#071426]">
              {store.apps.length}
            </p>
          </div>
          <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
            <p className="text-xs text-[#607085]">Pending Feedback</p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#856522]">
              {pendingFeedbackCount}
            </p>
          </div>
          <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
            <p className="text-xs text-[#607085]">Updates &amp; Notices</p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#071426]">
              {store.updates.length}
            </p>
          </div>
          <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
            <p className="text-xs text-[#607085]">Contact Inquiries</p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#071426]">
              {store.contacts.length}
            </p>
          </div>
        </div>

        {/* Workspace tabs */}
        <div
          role="tablist"
          aria-label="Administrator sections"
          className="mt-8 flex items-center gap-2 overflow-x-auto border-b border-[#DCE1E8]"
        >
          {navTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[42px] px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#071426]' : 'text-[#607085] hover:text-[#071426]'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="ms-1.5 font-mono text-xs tabular-nums text-[#607085]">
                    {tab.count}
                  </span>
                )}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#071426]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: APPLICATIONS */}
        {activeTab === 'apps' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#46556B]">
                Add planned or tested monthly releases, update versions, or set verified launch URLs.
              </p>
              <button
                type="button"
                onClick={openCreateApp}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#071426] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0C1F3A] whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#D4AF62]" aria-hidden="true" />
                <span>Add Application</span>
              </button>
            </div>

            {showAppForm && (
              <form
                onSubmit={handleSaveApp}
                className="rounded-lg border border-[#DCE1E8] bg-white p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#ECEFF3] pb-3">
                  <h2 className="font-display text-lg font-semibold text-[#071426]">
                    {editingAppId ? 'Edit Application' : 'New Application'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowAppForm(false)}
                    aria-label="Close form"
                    className="p-1.5 text-[#607085] hover:text-[#071426] cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {appFormError && (
                  <p role="alert" className="text-xs font-medium text-[#9F1239]">
                    {appFormError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">App Name *</label>
                    <input
                      type="text"
                      value={appName}
                      onChange={(e) => setAppName(e.target.value)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">Category</label>
                    <select
                      value={appCategoryId}
                      onChange={(e) => {
                        setAppCategoryId(e.target.value);
                        const found = store.categories.find((c) => c.id === e.target.value);
                        if (found) setAppChildFocused(found.isChildFocused);
                      }}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-3 text-sm"
                    >
                      {store.categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">Icon</label>
                    <select
                      value={appIcon}
                      onChange={(e) => setAppIcon(e.target.value as CategoryIconKey)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-3 text-sm"
                    >
                      {ICON_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">Status</label>
                    <select
                      value={appStatus}
                      onChange={(e) => setAppStatus(e.target.value as AppStatus)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-3 text-sm"
                    >
                      <option value="coming_soon">Coming Soon</option>
                      <option value="in_testing">In Testing</option>
                      <option value="released">Released</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">Version</label>
                    <input
                      type="text"
                      placeholder="Leave blank if planned"
                      value={appVersion}
                      onChange={(e) => setAppVersion(e.target.value)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">Release Date</label>
                    <input
                      type="date"
                      value={appReleaseDate}
                      onChange={(e) => setAppReleaseDate(e.target.value)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">
                      Future Monetization Model
                    </label>
                    <select
                      value={appMonetization}
                      onChange={(e) => setAppMonetization(e.target.value as MonetizationModel)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-3 text-sm"
                    >
                      <option value="free">Free</option>
                      <option value="freemium">Freemium (future)</option>
                      <option value="premium">Premium (future)</option>
                      <option value="ad_supported">Ad-supported (future)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#071426]">
                    Short Description *
                  </label>
                  <input
                    type="text"
                    value={appShortDesc}
                    onChange={(e) => setAppShortDesc(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#071426]">
                    Full Description
                  </label>
                  <textarea
                    rows={3}
                    value={appFullDesc}
                    onChange={(e) => setAppFullDesc(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#DCE1E8] px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">
                      Live App URL (shown only when Released)
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={appUrl}
                      onChange={(e) => setAppUrl(e.target.value)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">
                      Verified Download URL (shown only when Released)
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={downloadUrl}
                      onChange={(e) => setDownloadUrl(e.target.value)}
                      className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#071426]">
                      Features (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={appFeaturesText}
                      onChange={(e) => setAppFeaturesText(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#DCE1E8] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-[#071426]">
                        Target Platforms (comma separated)
                      </label>
                      <input
                        type="text"
                        value={appPlatforms}
                        onChange={(e) => setAppPlatforms(e.target.value)}
                        className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                      />
                    </div>
                    <label className="flex items-center gap-2.5 text-sm text-[#071426] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={appChildFocused}
                        onChange={(e) => setAppChildFocused(e.target.checked)}
                        className="h-4 w-4 accent-[#071426]"
                      />
                      <span>Children-focused app (requires guardian confirmation on feedback)</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAppForm(false)}
                    className="min-h-[40px] rounded-md border border-[#DCE1E8] px-4 py-2 text-sm text-[#334257] hover:bg-[#F5F6F8] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-md bg-[#071426] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0C1F3A] cursor-pointer"
                  >
                    Save Application
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto rounded-lg border border-[#DCE1E8] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#DCE1E8] bg-[#F5F6F8] text-xs font-medium text-[#46556B]">
                  <tr>
                    <th className="px-4 py-3">Application</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Version</th>
                    <th className="px-4 py-3">Model</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF3]">
                  {store.apps.map((app) => (
                    <tr key={app.id}>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#071426] text-[#D4AF62]">
                            <CategoryIcon icon={app.icon} className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="font-medium text-[#071426]">{app.name}</p>
                            {app.isChildFocused && (
                              <p className="text-[11px] text-[#856522]">Child-safe rules</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#46556B]">
                        {getCategoryName(app.categoryId)}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-medium text-[#071426] whitespace-nowrap">
                        {app.status === 'released'
                          ? 'Released'
                          : app.status === 'in_testing'
                            ? 'In Testing'
                            : 'Coming Soon'}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-[#0F1D30]">
                        {app.version || 'Planned'}
                      </td>
                      <td className="px-4 py-3.5 text-xs capitalize text-[#607085]">
                        {app.monetization.model.replace('_', ' ')}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openVersionModal(app)}
                            className="rounded border border-[#DCE1E8] px-2.5 py-1.5 text-xs font-medium text-[#071426] hover:bg-[#F5F6F8] cursor-pointer"
                          >
                            Update Version
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditApp(app)}
                            aria-label={`Edit ${app.name}`}
                            className="rounded border border-[#DCE1E8] p-1.5 text-[#334257] hover:bg-[#F5F6F8] hover:text-[#071426] cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              store.deleteApp(app.id);
                              notify(`Removed "${app.name}".`);
                            }}
                            aria-label={`Delete ${app.name}`}
                            className="rounded border border-[#DCE1E8] p-1.5 text-[#9F1239] hover:bg-[#FFF1F2] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveCategory}
              className="rounded-lg border border-[#DCE1E8] bg-white p-6 space-y-4 lg:col-span-5 h-fit"
            >
              <h2 className="font-display text-base font-semibold text-[#071426]">
                {editingCategoryId ? 'Edit Category' : 'Add Category'}
              </h2>
              {catError && (
                <p role="alert" className="text-xs font-medium text-[#9F1239]">
                  {catError}
                </p>
              )}
              <div>
                <label className="block text-xs font-medium text-[#071426]">Name *</label>
                <input
                  type="text"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#071426]">Description *</label>
                <textarea
                  rows={3}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#DCE1E8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#071426]">Icon</label>
                <select
                  value={catIcon}
                  onChange={(e) => setCatIcon(e.target.value as CategoryIconKey)}
                  className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-3 text-sm"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-2 text-xs text-[#071426] cursor-pointer">
                <input
                  type="checkbox"
                  checked={catChildFocused}
                  onChange={(e) => setCatChildFocused(e.target.checked)}
                  className="h-4 w-4 accent-[#071426]"
                />
                <span>Children-focused category</span>
              </label>
              {catChildFocused && (
                <div>
                  <label className="block text-xs font-medium text-[#071426]">Age Range</label>
                  <input
                    type="text"
                    placeholder="e.g. 1–5"
                    value={catAgeRange}
                    onChange={(e) => setCatAgeRange(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                  />
                </div>
              )}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="min-h-[40px] rounded-md bg-[#071426] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0C1F3A] cursor-pointer"
                >
                  {editingCategoryId ? 'Save Changes' : 'Add Category'}
                </button>
                {editingCategoryId && (
                  <button
                    type="button"
                    onClick={resetCategoryForm}
                    className="min-h-[40px] rounded-md border border-[#DCE1E8] px-3 py-2 text-sm text-[#46556B] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="divide-y divide-[#ECEFF3] rounded-lg border border-[#DCE1E8] bg-white lg:col-span-7">
              {store.categories.map((cat) => {
                const count = store.apps.filter((a) => a.categoryId === cat.id).length;
                return (
                  <div key={cat.id} className="flex items-start justify-between gap-4 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#DCE1E8] bg-[#F5F6F8] text-[#071426]">
                        <CategoryIcon icon={cat.icon} className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#071426]">{cat.name}</p>
                        <p className="mt-0.5 text-xs text-[#607085]">
                          {count} app{count === 1 ? '' : 's'}
                          {cat.isChildFocused ? ' · Parent-only feedback' : ''}
                        </p>
                        <p className="mt-1 text-xs text-[#46556B]">{cat.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditCategory(cat)}
                        aria-label={`Edit ${cat.name}`}
                        className="rounded border border-[#DCE1E8] p-1.5 text-[#334257] hover:bg-[#F5F6F8] cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        aria-label={`Delete ${cat.name}`}
                        className="rounded border border-[#DCE1E8] p-1.5 text-[#9F1239] hover:bg-[#FFF1F2] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: FEEDBACK MODERATION */}
        {activeTab === 'feedback' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'review', 'bug', 'suggestion', 'general'] as const).map((typeKey) => {
                const count =
                  typeKey === 'all'
                    ? store.feedback.length
                    : store.feedback.filter((f) => f.type === typeKey).length;
                const active = feedbackFilter === typeKey;
                const labelMap = {
                  all: 'All Entries',
                  review: 'App Reviews',
                  bug: 'Bug Reports',
                  suggestion: 'Suggestions',
                  general: 'General Feedback',
                };
                return (
                  <button
                    key={typeKey}
                    type="button"
                    onClick={() => setFeedbackFilter(typeKey)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#071426] text-white'
                        : 'border border-[#DCE1E8] bg-white text-[#334257] hover:text-[#071426]'
                    }`}
                  >
                    {labelMap[typeKey]}{' '}
                    <span className="ms-1 font-mono tabular-nums opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>

            {filteredFeedback.length === 0 ? (
              <div className="rounded-lg border border-[#DCE1E8] bg-white px-6 py-12 text-center text-sm text-[#607085]">
                No feedback entries in this queue yet. Submit any form in the Feedback section to
                test moderation (all new submissions enter as PENDING).
              </div>
            ) : (
              <div className="space-y-4">
                {filteredFeedback.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-lg border border-[#DCE1E8] bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="text-xs text-[#607085]">
                        <span className="font-mono font-medium text-[#071426]">{item.id}</span>
                        <span className="mx-1.5">·</span>
                        <span className="capitalize">{item.type}</span>
                        <span className="mx-1.5">·</span>
                        <span className={`font-semibold uppercase ${statusTone(item.status)}`}>
                          {item.status}
                        </span>
                        <span className="mx-1.5">·</span>
                        <span className="tabular-nums">
                          {formatIsoDate(item.createdAt, language)}
                        </span>
                        {item.isChildFocused && (
                          <>
                            <span className="mx-1.5">·</span>
                            <span className="inline-flex items-center gap-1 text-[#0E6245]">
                              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              Guardian confirmed
                            </span>
                          </>
                        )}
                      </div>

                      {item.rating && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[#856522]">
                          <Star className="h-3.5 w-3.5 fill-[#D4AF62] text-[#D4AF62]" aria-hidden="true" />
                          {item.rating} / 5
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-base font-semibold text-[#071426]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#607085]">
                      By {item.authorName}
                      {item.authorEmail ? ` (${item.authorEmail} — kept private)` : ''}
                      {item.appId ? ` · App: ${getAppName(item.appId)}` : ''}
                      {!item.appId && item.categoryId
                        ? ` · Category: ${getCategoryName(item.categoryId)}`
                        : ''}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#334257]">{item.message}</p>

                    {item.type === 'bug' && (item.severity || item.deviceInfo || item.appVersion || item.stepsToReproduce) && (
                      <div className="mt-3 border-t border-[#ECEFF3] pt-3 text-xs text-[#46556B] space-y-1">
                        <p>
                          Severity: <strong className="capitalize">{item.severity ?? '—'}</strong>
                          {item.appVersion ? ` · Version: ${item.appVersion}` : ''}
                          {item.deviceInfo ? ` · Device: ${item.deviceInfo}` : ''}
                        </p>
                        {item.stepsToReproduce && <p>Steps: {item.stepsToReproduce}</p>}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#ECEFF3] pt-4">
                      {item.type === 'review' && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              store.updateFeedbackStatus(item.id, 'approved');
                              notify(`Approved review ${item.id}. It is now visible publicly in this preview.`);
                            }}
                            className="min-h-[36px] rounded bg-[#0E6245] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                          >
                            Approve &amp; Publish
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              store.updateFeedbackStatus(item.id, 'rejected');
                              notify(`Rejected review ${item.id}.`);
                            }}
                            className="min-h-[36px] rounded border border-[#DCE1E8] px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:bg-[#FFF1F2] cursor-pointer"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {item.type === 'bug' && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              store.updateFeedbackStatus(item.id, 'resolved');
                              notify(`Marked bug report ${item.id} as resolved.`);
                            }}
                            className="min-h-[36px] rounded bg-[#071426] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            Mark Resolved
                          </button>
                          <button
                            type="button"
                            onClick={() => store.updateFeedbackStatus(item.id, 'rejected')}
                            className="min-h-[36px] rounded border border-[#DCE1E8] px-3 py-1.5 text-xs font-medium text-[#46556B] cursor-pointer"
                          >
                            Close / Declined
                          </button>
                        </>
                      )}

                      {item.type === 'suggestion' && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              store.updateFeedbackStatus(item.id, 'planned');
                              notify(`Marked suggestion ${item.id} as planned.`);
                            }}
                            className="min-h-[36px] rounded bg-[#071426] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            Mark Planned
                          </button>
                          <button
                            type="button"
                            onClick={() => store.updateFeedbackStatus(item.id, 'rejected')}
                            className="min-h-[36px] rounded border border-[#DCE1E8] px-3 py-1.5 text-xs font-medium text-[#46556B] cursor-pointer"
                          >
                            Decline
                          </button>
                        </>
                      )}

                      {item.type === 'general' && (
                        <button
                          type="button"
                          onClick={() => {
                            store.updateFeedbackStatus(item.id, 'resolved');
                            notify(`Marked feedback ${item.id} as reviewed.`);
                          }}
                          className="min-h-[36px] rounded bg-[#071426] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          Mark Reviewed
                        </button>
                      )}

                      {item.status !== 'pending' && (
                        <button
                          type="button"
                          onClick={() => store.updateFeedbackStatus(item.id, 'pending')}
                          className="min-h-[36px] rounded border border-[#DCE1E8] px-3 py-1.5 text-xs font-medium text-[#334257] cursor-pointer"
                        >
                          Return to Pending
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          store.deleteFeedback(item.id);
                          notify(`Deleted entry ${item.id}.`);
                        }}
                        className="ms-auto min-h-[36px] rounded border border-[#DCE1E8] px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:bg-[#FFF1F2] cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: UPDATES & ANNOUNCEMENTS */}
        {activeTab === 'updates' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handlePublishUpdate}
              className="rounded-lg border border-[#DCE1E8] bg-white p-6 space-y-4 lg:col-span-5 h-fit"
            >
              <h2 className="font-display text-base font-semibold text-[#071426]">
                Publish Update or Announcement
              </h2>
              {updError && (
                <p role="alert" className="text-xs font-medium text-[#9F1239]">
                  {updError}
                </p>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#071426]">Type</label>
                  <select
                    value={updType}
                    onChange={(e) => setUpdType(e.target.value as UpdateCategory)}
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-2.5 text-sm"
                  >
                    <option value="announcement">Announcement</option>
                    <option value="new_release">New Release</option>
                    <option value="new_feature">New Feature</option>
                    <option value="bug_fix">Bug Fix</option>
                    <option value="version_update">Version Update</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#071426]">Date</label>
                  <input
                    type="date"
                    value={updDate}
                    onChange={(e) => setUpdDate(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#071426]">
                    Related App (optional)
                  </label>
                  <select
                    value={updAppId}
                    onChange={(e) => setUpdAppId(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-2.5 text-sm"
                  >
                    <option value="">None</option>
                    {store.apps.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#071426]">
                    Version (optional)
                  </label>
                  <input
                    type="text"
                    value={updVersion}
                    onChange={(e) => setUpdVersion(e.target.value)}
                    placeholder="e.g. 1.1.0"
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 font-mono text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#071426]">Headline *</label>
                <input
                  type="text"
                  value={updTitle}
                  onChange={(e) => setUpdTitle(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#071426]">Summary *</label>
                <textarea
                  rows={4}
                  value={updSummary}
                  onChange={(e) => setUpdSummary(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#DCE1E8] px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-[#071426] cursor-pointer">
                <input
                  type="checkbox"
                  checked={updIsDemo}
                  onChange={(e) => setUpdIsDemo(e.target.checked)}
                  className="h-4 w-4 accent-[#071426]"
                />
                <span>Mark as Demonstration Content</span>
              </label>
              <button
                type="submit"
                className="min-h-[40px] rounded-md bg-[#071426] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0C1F3A] cursor-pointer"
              >
                Publish Entry
              </button>
            </form>

            <div className="divide-y divide-[#ECEFF3] rounded-lg border border-[#DCE1E8] bg-white lg:col-span-7">
              {store.updates.map((upd) => (
                <div key={upd.id} className="flex items-start justify-between gap-4 p-4">
                  <div>
                    <p className="text-xs text-[#607085]">
                      <span className="font-mono tabular-nums">{upd.date}</span>
                      <span className="mx-1.5">·</span>
                      <span className="capitalize">{upd.type.replace('_', ' ')}</span>
                      {upd.isDemonstration && (
                        <>
                          <span className="mx-1.5">·</span>
                          <span className="font-medium text-[#856522]">Demonstration</span>
                        </>
                      )}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#071426]">{upd.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#46556B]">{upd.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      store.deleteUpdate(upd.id);
                      notify('Removed update entry.');
                    }}
                    aria-label={`Delete ${upd.title}`}
                    className="rounded border border-[#DCE1E8] p-1.5 text-[#9F1239] hover:bg-[#FFF1F2] shrink-0 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CONTACT INQUIRIES */}
        {activeTab === 'messages' && (
          <div className="mt-6 space-y-4">
            {store.contacts.length === 0 ? (
              <div className="rounded-lg border border-[#DCE1E8] bg-white px-6 py-12 text-center text-sm text-[#607085]">
                No contact inquiries have been logged in this browser preview yet.
              </div>
            ) : (
              store.contacts.map((msg) => (
                <article key={msg.id} className="rounded-lg border border-[#DCE1E8] bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#607085]">
                    <span>
                      <strong className="font-mono text-[#071426]">{msg.id}</strong> ·{' '}
                      {formatIsoDate(msg.createdAt, language)}
                    </span>
                    <span className="font-medium uppercase text-[#071426]">
                      {msg.status === 'reviewed' ? 'Reviewed' : 'New (local preview)'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#071426]">
                    {msg.subject}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#46556B]">
                    From {msg.name} ({msg.email})
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334257]">{msg.message}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#ECEFF3] pt-3">
                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded bg-[#071426] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#D4AF62]" aria-hidden="true" />
                      <span>Reply in Email App</span>
                    </a>
                    {msg.status !== 'reviewed' && (
                      <button
                        type="button"
                        onClick={() => store.markContactReviewed(msg.id)}
                        className="min-h-[36px] rounded border border-[#DCE1E8] px-3 py-1.5 text-xs font-medium text-[#071426] cursor-pointer"
                      >
                        Mark Reviewed
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => store.deleteContact(msg.id)}
                      className="ms-auto min-h-[36px] rounded border border-[#DCE1E8] px-3 py-1.5 text-xs font-medium text-[#9F1239] cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* TAB 6: EMBLEM PREVIEW & SETUP */}
        {activeTab === 'setup' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-[#DCE1E8] bg-white p-6">
                <h2 className="font-display text-base font-semibold text-[#071426]">
                  Official Golden Emblem
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#46556B]">
                  The official NS Labz.in golden logo is active in the top-right header and footer
                  with its original design, proportions, and colours preserved. You can optionally
                  test an alternate file in this browser below.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <div className="rounded-md bg-[#071426] p-3">
                    <EmblemPlaceholder size="admin" />
                  </div>
                  <div className="space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/svg+xml,image/webp,image/jpeg"
                      onChange={handleEmblemFileChange}
                      className="sr-only"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#071426] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0C1F3A] cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#D4AF62]" aria-hidden="true" />
                      <span>Preview Alternate File</span>
                    </button>
                    {store.emblemPreviewUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          store.setEmblemPreviewUrl(null);
                          notify('Restored official NS Labz.in golden logo.');
                        }}
                        className="block text-xs font-medium text-[#9F1239] underline underline-offset-4 cursor-pointer"
                      >
                        Restore official emblem
                      </button>
                    )}
                  </div>
                </div>
                {emblemError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-[#9F1239]">
                    {emblemError}
                  </p>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  store.updateBrandProfile({
                    founderName: founderNameInput,
                    founderNote: founderNoteInput,
                  });
                  notify(
                    founderNameInput.trim()
                      ? 'Updated optional founder details in local preview.'
                      : 'Cleared optional founder details.'
                  );
                }}
                className="rounded-lg border border-[#DCE1E8] bg-white p-6 space-y-4"
              >
                <div>
                  <h2 className="font-display text-base font-semibold text-[#071426]">
                    Founder Details (Optional)
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#46556B]">
                    Left blank intentionally. Fill this in whenever you are ready to display the
                    founder&apos;s name under About NS Labz.in, or set{' '}
                    <code className="font-mono text-[#071426]">INITIAL_BRAND_PROFILE</code> in{' '}
                    <code className="font-mono text-[#071426]">src/data/seedData.ts</code>.
                  </p>
                </div>

                <div>
                  <label htmlFor="admin-founder-name" className="block text-xs font-medium text-[#071426]">
                    Founder Name (optional)
                  </label>
                  <input
                    id="admin-founder-name"
                    type="text"
                    maxLength={100}
                    value={founderNameInput}
                    onChange={(e) => setFounderNameInput(e.target.value)}
                    placeholder="Leave blank until ready"
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="admin-founder-note" className="block text-xs font-medium text-[#071426]">
                    Short Role or Note (optional)
                  </label>
                  <input
                    id="admin-founder-note"
                    type="text"
                    maxLength={160}
                    value={founderNoteInput}
                    onChange={(e) => setFounderNoteInput(e.target.value)}
                    placeholder="Optional short title or note"
                    className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="min-h-[38px] rounded-md bg-[#071426] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0C1F3A] cursor-pointer"
                  >
                    Save Founder Details
                  </button>
                  {(founderNameInput || founderNoteInput || store.brandProfile.founderName) && (
                    <button
                      type="button"
                      onClick={() => {
                        setFounderNameInput('');
                        setFounderNoteInput('');
                        store.updateBrandProfile({ founderName: '', founderNote: '' });
                        notify('Cleared optional founder details.');
                      }}
                      className="min-h-[38px] rounded-md border border-[#DCE1E8] px-3 py-2 text-xs text-[#46556B] hover:text-[#071426] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </form>

              <div className="rounded-lg border border-[#DCE1E8] bg-white p-6">
                <h2 className="font-display text-base font-semibold text-[#071426]">
                  Reset Local Preview Data
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#46556B]">
                  Restores the initial 8 categories, Coming Soon roadmap entries, and demonstration
                  updates while clearing test feedback and messages stored in this browser.
                </p>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#DCE1E8] px-4 py-2 text-xs font-semibold text-[#9F1239] hover:bg-[#FFF1F2] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Preview Data</span>
                  </button>
                ) : (
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        store.resetPreviewData();
                        setFounderNameInput('');
                        setFounderNoteInput('');
                        setConfirmReset(false);
                        notify('Local preview data restored to initial defaults.');
                      }}
                      className="min-h-[38px] rounded-md bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[38px] rounded-md border border-[#DCE1E8] px-3 py-2 text-xs text-[#334257] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-[#DCE1E8] bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-base font-semibold text-[#071426]">
                Firebase Configuration Status
              </h2>
              <p className="mt-1 text-xs text-[#607085]">
                Values are read from <code className="font-mono">VITE_FIREBASE_*</code> environment
                variables. Never commit credentials or personal passwords.
              </p>

              <ul className="mt-4 divide-y divide-[#ECEFF3] border-y border-[#ECEFF3] text-xs">
                {envStatuses.map((envItem) => (
                  <li key={envItem.key} className="flex items-center justify-between py-2.5">
                    <span className="font-mono text-[#071426]">{envItem.key}</span>
                    <span
                      className={
                        envItem.configured
                          ? 'font-semibold text-[#0E6245]'
                          : 'font-medium text-[#856522]'
                      }
                    >
                      {envItem.configured ? 'Configured' : 'Missing'}
                    </span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-display text-sm font-semibold text-[#071426]">
                Production Deployment Checklist
              </h3>
              <ol className="mt-3 space-y-3.5">
                {setupChecklist.map((item) => (
                  <li key={item.step} className="text-xs leading-relaxed text-[#46556B]">
                    <p className="font-semibold text-[#071426]">
                      <span className="me-2 font-mono tabular-nums text-[#856522]">
                        {item.step}
                      </span>
                      {item.title}
                    </p>
                    <p className="mt-0.5 ps-6">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* TAB 7: LANGUAGE QUALITY CHECKER */}
        {activeTab === 'languages' && <LanguageQualityPanel notify={notify} />}
      </div>

      {/* Quick Version Update Modal */}
      {versionApp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="version-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040C18]/70 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setVersionApp(null);
          }}
        >
          <form
            onSubmit={handleSaveVersion}
            className="w-full max-w-md rounded-lg border border-[#DCE1E8] bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 id="version-modal-title" className="font-display text-lg font-semibold text-[#071426]">
                Update Version · {versionApp.name}
              </h2>
              <button
                type="button"
                onClick={() => setVersionApp(null)}
                aria-label="Close modal"
                className="p-1 text-[#607085] hover:text-[#071426] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#071426]">Version *</label>
                <input
                  type="text"
                  required
                  value={nextVersion}
                  onChange={(e) => setNextVersion(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#071426]">Status</label>
                <select
                  value={nextAppStatus}
                  onChange={(e) => setNextAppStatus(e.target.value as AppStatus)}
                  className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] bg-white px-2.5 text-sm"
                >
                  <option value="coming_soon">Coming Soon</option>
                  <option value="in_testing">In Testing</option>
                  <option value="released">Released</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#071426]">Release Date</label>
              <input
                type="date"
                value={nextReleaseDate}
                onChange={(e) => setNextReleaseDate(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-[#DCE1E8] px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#071426]">
                Release note (optional)
              </label>
              <textarea
                rows={3}
                value={versionNote}
                onChange={(e) => setVersionNote(e.target.value)}
                placeholder="Summarize what changed in this version…"
                className="mt-1 w-full rounded-md border border-[#DCE1E8] px-3 py-2 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#071426] cursor-pointer">
              <input
                type="checkbox"
                checked={publishVersionAnnouncement}
                onChange={(e) => setPublishVersionAnnouncement(e.target.checked)}
                className="h-4 w-4 accent-[#071426]"
              />
              <span>Also publish entry under Latest Updates</span>
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVersionApp(null)}
                className="min-h-[40px] rounded-md border border-[#DCE1E8] px-4 py-2 text-xs font-medium text-[#334257] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-md bg-[#071426] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Save Version
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
