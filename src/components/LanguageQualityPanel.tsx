import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Download,
  Globe,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { LanguageCode } from '../types';
import { SUPPORTED_LANGUAGES } from '../i18n/languages';
import { BASE_DICTIONARIES, useLanguage } from '../i18n/LanguageContext';
import {
  analyzeLanguageQuality,
  buildQualityReport,
  loadVerifiedMap,
  saveVerifiedMap,
} from '../i18n/quality';

type EntryFilter = 'all' | 'issues' | 'missing' | 'same_as_en' | 'overrides' | 'unverified' | 'verified';

interface LanguageQualityPanelProps {
  notify: (message: string) => void;
}

export const LanguageQualityPanel: React.FC<LanguageQualityPanelProps> = ({ notify }) => {
  const { overrides, setTranslationOverride, clearTranslationOverride, resetLanguageOverrides } =
    useLanguage();

  const [selectedCode, setSelectedCode] = useState<LanguageCode>('ml');
  const [filter, setFilter] = useState<EntryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [verifiedMap, setVerifiedMap] = useState<Partial<Record<LanguageCode, string[]>>>(() =>
    loadVerifiedMap()
  );
  const [draftValues, setDraftValues] = useState<Record<string, string>>({});
  const [confirmResetLang, setConfirmResetLang] = useState(false);

  const summaries = useMemo(
    () =>
      SUPPORTED_LANGUAGES.map((lang) =>
        analyzeLanguageQuality(
          lang.code,
          BASE_DICTIONARIES.en,
          BASE_DICTIONARIES.ml,
          BASE_DICTIONARIES[lang.code],
          overrides[lang.code],
          verifiedMap[lang.code] ?? []
        )
      ),
    [overrides, verifiedMap]
  );

  const selectedSummary = useMemo(
    () => summaries.find((s) => s.code === selectedCode) ?? summaries[0],
    [summaries, selectedCode]
  );

  const overallStats = useMemo(() => {
    const totalKeys = summaries[0]?.totalKeys ?? 0;
    const totalCells = summaries.reduce((acc, s) => acc + s.totalKeys, 0);
    const totalTranslated = summaries.reduce((acc, s) => acc + s.translatedKeys, 0);
    const totalIssues = summaries.reduce((acc, s) => acc + s.issueKeys, 0);
    const totalOverrides = summaries.reduce((acc, s) => acc + s.overrideKeys, 0);
    const nonEnSummaries = summaries.filter((s) => s.code !== 'en');
    const nonEnCells = nonEnSummaries.reduce((acc, s) => acc + s.totalKeys, 0);
    const nonEnVerified = nonEnSummaries.reduce((acc, s) => acc + s.humanVerifiedKeys, 0);
    return {
      totalLanguages: summaries.length,
      totalKeys,
      automatedPct: totalCells ? Math.round((totalTranslated / totalCells) * 100) : 0,
      totalIssues,
      totalOverrides,
      nonEnVerified,
      nonEnCells,
    };
  }, [summaries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return selectedSummary.entries.filter((entry) => {
      if (filter === 'issues' && entry.issues.length === 0) return false;
      if (filter === 'missing' && !entry.isMissing) return false;
      if (filter === 'same_as_en' && !(entry.isSameAsEnglish && !entry.isAllowlistedEnglish)) {
        return false;
      }
      if (filter === 'overrides' && !entry.isOverridden) return false;
      if (filter === 'unverified' && entry.isHumanVerified) return false;
      if (filter === 'verified' && !entry.isHumanVerified) return false;

      if (q) {
        return (
          entry.path.toLowerCase().includes(q) ||
          entry.english.toLowerCase().includes(q) ||
          entry.effectiveValue.toLowerCase().includes(q) ||
          entry.malayalamRef.toLowerCase().includes(q) ||
          entry.malayalamExplanation.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedSummary, filter, searchQuery]);

  const handleToggleVerified = (code: LanguageCode, path: string) => {
    if (code === 'en') return;
    setVerifiedMap((prev) => {
      const current = new Set(prev[code] ?? []);
      if (current.has(path)) {
        current.delete(path);
      } else {
        current.add(path);
      }
      const next = { ...prev, [code]: Array.from(current) };
      saveVerifiedMap(next);
      return next;
    });
  };

  const handleDraftChange = (code: LanguageCode, path: string, value: string) => {
    setDraftValues((prev) => ({
      ...prev,
      [`${code}::${path}`]: value,
    }));
  };

  const handleSaveOverride = (code: LanguageCode, path: string, currentValue: string) => {
    const draftKey = `${code}::${path}`;
    const valueToSave = draftKey in draftValues ? draftValues[draftKey] : currentValue;
    setTranslationOverride(code, path, valueToSave);
    setDraftValues((prev) => {
      const next = { ...prev };
      delete next[draftKey];
      return next;
    });
    notify(`Saved local override for ${code.toUpperCase()} · ${path}`);
  };

  const handleRevertOverride = (code: LanguageCode, path: string) => {
    const draftKey = `${code}::${path}`;
    clearTranslationOverride(code, path);
    setDraftValues((prev) => {
      const next = { ...prev };
      delete next[draftKey];
      return next;
    });
    notify(`Reverted ${code.toUpperCase()} · ${path} to default translation.`);
  };

  const handleResetLanguageOverrides = () => {
    resetLanguageOverrides(selectedCode);
    setDraftValues((prev) => {
      const prefix = `${selectedCode}::`;
      const next: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(prefix)) next[k] = v;
      }
      return next;
    });
    setConfirmResetLang(false);
    notify(`Reset all overrides for ${selectedSummary.englishName}.`);
  };

  const handleExportReport = () => {
    const report = buildQualityReport(summaries);
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `nslabz-language-quality-report-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    notify('Downloaded Language Quality Report (JSON).');
  };

  const handleSelectLanguage = (code: LanguageCode) => {
    setSelectedCode(code);
    setConfirmResetLang(false);
  };

  return (
    <div className="mt-6 space-y-6">
      {/* Explicit distinction notice: Automated checks vs Human verification */}
      <div className="rounded-lg border border-[#D4AF62]/60 bg-[#FFFDF7] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#856522]" aria-hidden="true" />
            <div className="space-y-1 text-xs leading-relaxed text-[#334257]">
              <p className="font-display text-sm font-semibold text-[#071426]">
                Automated Checks vs. Human-Verified Translations
              </p>
              <p>
                <strong>Automated checks</strong> verify completeness, empty strings, text
                accidentally left in English, email/number preservation, length anomalies, and
                script presence. They do <strong>not</strong> guarantee grammar, nuance, or
                cultural accuracy.
              </p>
              <p className="text-[#46556B]">
                <strong>മലയാളം കുറിപ്പ്:</strong> ഓട്ടോമാറ്റിക് പരിശോധന വാചകങ്ങളുടെ
                ലഭ്യതയും ഘടനയും മാത്രമാണ് പരിശോധിക്കുന്നത്. സ്വാഭാവികതയും കൃത്യതയും
                ഉറപ്പാക്കാൻ മാതൃഭാഷാ പരിശോധന (Human Verification) നടത്തി അടയാളപ്പെടുത്തുക.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-md bg-[#071426] px-4 py-2 text-xs font-semibold text-[#D4AF62] transition-colors hover:bg-[#0C1F3A] cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Report (JSON)</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
          <p className="text-xs text-[#607085]">Supported Languages</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#071426]">
            {overallStats.totalLanguages}
          </p>
          <p className="mt-0.5 text-[11px] text-[#607085]">EN #1 default · ML #2 · AR RTL</p>
        </div>
        <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
          <p className="text-xs text-[#607085]">Automated Completeness</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#0E6245]">
            {overallStats.automatedPct}%
          </p>
          <p className="mt-0.5 text-[11px] text-[#607085]">
            {overallStats.totalKeys} keys per language
          </p>
        </div>
        <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
          <p className="text-xs text-[#607085]">Flagged Automated Warnings</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#856522]">
            {overallStats.totalIssues}
          </p>
          <p className="mt-0.5 text-[11px] text-[#607085]">
            {overallStats.totalOverrides} local overrides saved
          </p>
        </div>
        <div className="rounded-md border border-[#DCE1E8] bg-white p-4">
          <p className="text-xs text-[#607085]">Human-Verified (Non-EN)</p>
          <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#071426]">
            {overallStats.nonEnVerified}
            <span className="text-sm font-normal text-[#607085]">/{overallStats.nonEnCells}</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#607085]">Stored locally in browser</p>
        </div>
      </div>

      {/* 20-Language Overview Table */}
      <div className="overflow-hidden rounded-lg border border-[#DCE1E8] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEFF3] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-[#856522]" aria-hidden="true" />
            <h2 className="font-display text-sm font-semibold text-[#071426]">
              20-Language Completeness Overview (Exact Selector Order)
            </h2>
          </div>
          <span className="text-[11px] text-[#607085]">Select any language to inspect &amp; edit</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-start text-xs">
            <thead>
              <tr className="border-b border-[#ECEFF3] bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wide text-[#607085]">
                <th className="px-3 py-2.5 text-start">#</th>
                <th className="px-3 py-2.5 text-start">Language</th>
                <th className="px-3 py-2.5 text-start">Dir</th>
                <th className="px-3 py-2.5 text-start">Automated Coverage</th>
                <th className="px-3 py-2.5 text-end">Missing</th>
                <th className="px-3 py-2.5 text-end">Same as EN</th>
                <th className="px-3 py-2.5 text-end">Warnings</th>
                <th className="px-3 py-2.5 text-end">Human Verified</th>
                <th className="px-3 py-2.5 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF3]">
              {summaries.map((s) => {
                const isSelected = s.code === selectedCode;
                return (
                  <tr
                    key={s.code}
                    className={
                      isSelected ? 'bg-[#FFFDF5]' : 'hover:bg-[#F8F9FB]/70 transition-colors'
                    }
                  >
                    <td className="px-3 py-2.5 font-mono tabular-nums text-[#607085]">
                      {s.orderIndex}
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="font-semibold text-[#071426]">{s.nativeName}</span>
                      <span className="ms-2 text-[#607085]">
                        {s.englishName} ({s.code.toUpperCase()})
                      </span>
                      {s.overrideKeys > 0 && (
                        <span className="ms-2 text-[10px] font-semibold text-[#856522]">
                          {s.overrideKeys} edited
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 font-mono uppercase text-[11px] text-[#46556B]">
                      {s.dir}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-[#ECEFF3]">
                          <div
                            className={`h-full ${
                              s.completenessPct === 100 ? 'bg-[#0E6245]' : 'bg-[#D4AF62]'
                            }`}
                            style={{ width: `${s.completenessPct}%` }}
                          />
                        </div>
                        <span className="font-mono tabular-nums text-[#071426]">
                          {s.completenessPct}%
                        </span>
                        <span className="text-[11px] text-[#607085]">
                          ({s.translatedKeys}/{s.totalKeys})
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-end font-mono tabular-nums">
                      <span className={s.missingKeys > 0 ? 'font-semibold text-[#9F1239]' : 'text-[#607085]'}>
                        {s.missingKeys}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-end font-mono tabular-nums">
                      <span className={s.sameAsEnglishKeys > 0 ? 'font-semibold text-[#856522]' : 'text-[#607085]'}>
                        {s.sameAsEnglishKeys}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-end font-mono tabular-nums">
                      <span className={s.issueKeys > 0 ? 'font-semibold text-[#856522]' : 'text-[#0E6245]'}>
                        {s.issueKeys}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-end font-mono tabular-nums">
                      {s.code === 'en' ? (
                        <span className="text-[11px] font-medium text-[#0E6245]">Source</span>
                      ) : (
                        <span className={s.humanVerifiedKeys > 0 ? 'text-[#0E6245] font-medium' : 'text-[#607085]'}>
                          {s.humanVerifiedKeys}/{s.totalKeys}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-end">
                      <button
                        type="button"
                        onClick={() => handleSelectLanguage(s.code)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#071426] text-[#D4AF62]'
                            : 'border border-[#DCE1E8] bg-white text-[#071426] hover:border-[#D4AF62]'
                        }`}
                      >
                        {isSelected ? 'Inspecting' : 'Inspect'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side-by-Side Inspector */}
      <div className="rounded-lg border border-[#DCE1E8] bg-white">
        <div className="border-b border-[#ECEFF3] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-[#071426]">
                Inspecting: {selectedSummary.nativeName} ({selectedSummary.englishName} ·{' '}
                {selectedSummary.code.toUpperCase()} · {selectedSummary.dir.toUpperCase()})
              </h3>
              <p className="mt-0.5 text-xs text-[#607085]">
                Showing {filteredEntries.length} of {selectedSummary.totalKeys} translation keys ·{' '}
                {selectedSummary.allowlistedEnglishKeys} brand/proper-noun terms intentionally kept
                in English.
              </p>
            </div>

            {selectedSummary.overrideKeys > 0 && (
              <div>
                {!confirmResetLang ? (
                  <button
                    type="button"
                    onClick={() => setConfirmResetLang(true)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#9F1239]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:bg-[#FFF1F2] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset {selectedSummary.overrideKeys} Override(s)</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetLanguageOverrides}
                      className="min-h-[34px] rounded-md bg-[#9F1239] px-3 py-1 text-xs font-semibold text-white cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetLang(false)}
                      className="min-h-[34px] rounded-md border border-[#DCE1E8] px-3 py-1 text-xs text-[#334257] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[240px] flex-1">
              <Search
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#607085]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search key path, English, Malayalam reference, or translation…"
                className="h-10 w-full rounded-md border border-[#DCE1E8] bg-white ps-9 pe-3 text-xs text-[#071426] focus:border-[#D4AF62] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All', count: selectedSummary.totalKeys },
                  { id: 'issues', label: 'Warnings', count: selectedSummary.issueKeys },
                  { id: 'missing', label: 'Missing', count: selectedSummary.missingKeys },
                  { id: 'same_as_en', label: 'Same as EN', count: selectedSummary.sameAsEnglishKeys },
                  { id: 'overrides', label: 'Edited', count: selectedSummary.overrideKeys },
                  {
                    id: 'unverified',
                    label: 'Unverified',
                    count: selectedSummary.totalKeys - selectedSummary.humanVerifiedKeys,
                  },
                  { id: 'verified', label: 'Verified', count: selectedSummary.humanVerifiedKeys },
                ] as Array<{ id: EntryFilter; label: string; count: number }>
              ).map((chip) => {
                const active = filter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setFilter(chip.id)}
                    className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#071426] text-[#D4AF62]'
                        : 'border border-[#DCE1E8] bg-[#F8F9FB] text-[#334257] hover:border-[#D4AF62]'
                    }`}
                  >
                    {chip.label} <span className="font-mono opacity-80">({chip.count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#ECEFF3] max-h-[680px] overflow-y-auto">
          {filteredEntries.length === 0 ? (
            <div className="p-10 text-center text-xs text-[#607085]">
              No translation entries match this filter.
            </div>
          ) : (
            filteredEntries.map((entry) => {
              const draftKey = `${selectedCode}::${entry.path}`;
              const currentDraft =
                draftKey in draftValues ? draftValues[draftKey] : entry.effectiveValue;
              const hasUnsavedEdit = currentDraft !== entry.effectiveValue;

              return (
                <div
                  key={entry.path}
                  className={`p-4 sm:p-5 space-y-3 ${
                    entry.issues.length > 0 ? 'bg-[#FFFDF5]' : 'bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-[11px] text-[#071426]">
                        {entry.path}
                      </code>
                      {entry.isOverridden && (
                        <span className="rounded bg-[#D4AF62]/20 px-2 py-0.5 text-[10px] font-semibold text-[#856522]">
                          Local Override
                        </span>
                      )}
                      {entry.isAllowlistedEnglish && entry.isSameAsEnglish && (
                        <span className="rounded bg-[#E2E8F0] px-2 py-0.5 text-[10px] font-medium text-[#334257]">
                          Intentional Brand/Term
                        </span>
                      )}
                      {entry.issues.length === 0 ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0E6245]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Automated OK</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#856522]">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{entry.issueMessages[0]}</span>
                        </span>
                      )}
                    </div>

                    {selectedCode !== 'en' && (
                      <button
                        type="button"
                        onClick={() => handleToggleVerified(selectedCode, entry.path)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                          entry.isHumanVerified
                            ? 'border-[#0E6245]/40 bg-[#ECFDF5] text-[#0E6245]'
                            : 'border-[#DCE1E8] bg-white text-[#46556B] hover:border-[#0E6245]/50'
                        }`}
                      >
                        {entry.isHumanVerified ? (
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Check className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        )}
                        <span>
                          {entry.isHumanVerified ? 'Human-Verified' : 'Mark Human-Verified'}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Malayalam explanation */}
                  <p className="text-[11px] text-[#46556B]">
                    <span className="font-semibold text-[#071426]">മലയാളം വിശദീകരണം:</span>{' '}
                    {entry.malayalamExplanation}
                  </p>

                  {/* Side-by-side comparison */}
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                    <div className="space-y-2 rounded-md border border-[#ECEFF3] bg-[#F8F9FB] p-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-[#607085]">
                          English Source
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-[#071426]">
                          {entry.english}
                        </p>
                      </div>
                      {selectedCode !== 'ml' && (
                        <div className="border-t border-[#E2E8F0] pt-2">
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#607085]">
                            Malayalam Reference (മലയാളം)
                          </p>
                          <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-[#334257]">
                            {entry.malayalamRef}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between gap-2 rounded-md border border-[#DCE1E8] bg-white p-3">
                      <div className="space-y-1">
                        <label
                          htmlFor={`lang-edit-${entry.path}`}
                          className="block text-[10px] font-semibold uppercase tracking-wide text-[#607085]"
                        >
                          {selectedSummary.englishName} Translation (Editable Local Override)
                        </label>
                        <textarea
                          id={`lang-edit-${entry.path}`}
                          dir={selectedSummary.dir}
                          rows={Math.min(5, Math.max(2, Math.ceil(entry.effectiveValue.length / 65)))}
                          value={currentDraft}
                          onChange={(e) =>
                            handleDraftChange(selectedCode, entry.path, e.target.value)
                          }
                          className="w-full rounded-md border border-[#DCE1E8] px-2.5 py-2 text-xs leading-relaxed text-[#071426] focus:border-[#D4AF62] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {entry.isOverridden && (
                          <button
                            type="button"
                            onClick={() => handleRevertOverride(selectedCode, entry.path)}
                            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-[#DCE1E8] px-2.5 py-1 text-[11px] font-medium text-[#46556B] hover:text-[#9F1239] cursor-pointer"
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            <span>Revert</span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={!hasUnsavedEdit && !entry.isOverridden}
                          onClick={() =>
                            handleSaveOverride(selectedCode, entry.path, currentDraft)
                          }
                          className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-3 py-1 text-[11px] font-semibold transition-colors ${
                            hasUnsavedEdit
                              ? 'bg-[#071426] text-[#D4AF62] hover:bg-[#0C1F3A] cursor-pointer'
                              : 'border border-[#ECEFF3] bg-[#F8F9FB] text-[#94A3B8] cursor-default'
                          }`}
                        >
                          <Save className="h-3 w-3" aria-hidden="true" />
                          <span>{hasUnsavedEdit ? 'Save Override' : 'Saved'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {entry.issueMessages.length > 1 && (
                    <ul className="list-disc ps-5 text-[11px] text-[#856522] space-y-0.5">
                      {entry.issueMessages.slice(1).map((msg, idx) => (
                        <li key={idx}>{msg}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
