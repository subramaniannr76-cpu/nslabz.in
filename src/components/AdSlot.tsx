import type { AdConfig } from '../types/studio';

interface AdSlotProps {
  config: AdConfig;
  slotKey: keyof AdConfig['slots'];
  label?: string;
}

/**
 * Future-ready Google AdSense slot wrapper.
 * Renders nothing by default when config.enabled is false so no ads are forced on visitors.
 */
export function AdSlot({ config, slotKey, label = 'Advertisement placement ready' }: AdSlotProps) {
  if (!config.enabled) return null;

  const slotId = config.slots[slotKey];

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-4 sm:px-6 lg:px-8">
      <div
        className="flex min-h-[88px] items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-[#0a1426]/60 px-4 py-3 text-center text-xs text-slate-400"
        data-ad-publisher={config.publisherId || 'unconfigured'}
        data-ad-slot={slotId || slotKey}
      >
        <span>
          {label} · {config.publisherId ? config.publisherId : 'Configure AdSense Publisher ID in Admin'}
        </span>
      </div>
    </div>
  );
}
