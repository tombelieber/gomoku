import { type ReactNode, useState } from "react";
import { ResponsiveDialog } from "@/components/ResponsiveDialog";
import {
  type InstallPlatform,
  detectInstallPlatform,
  usePWA,
} from "@/hooks/usePWA";
import { useToast } from "@/hooks/useToast";
import { useI18n } from "@/i18n/store";
import type { Translation } from "@/i18n/types";

function StepIcon({ kind }: { kind: "share" | "plus-square" | "menu-dots" | "download" | "external" }) {
  const shared = {
    className: "install-inline-icon",
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  if (kind === "share") {
    return (
      <svg {...shared}>
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <polyline points="16 6 12 2 8 6" />
        <line x1="12" y1="2" x2="12" y2="15" />
      </svg>
    );
  }
  if (kind === "plus-square") {
    return (
      <svg {...shared}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    );
  }
  if (kind === "menu-dots") {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <circle cx="12" cy="5" r="1.8" />
        <circle cx="12" cy="12" r="1.8" />
        <circle cx="12" cy="19" r="1.8" />
      </svg>
    );
  }
  if (kind === "download") {
    return (
      <svg {...shared}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function buildSteps(device: InstallPlatform, t: Translation): readonly ReactNode[] {
  if (device === "ios") {
    return [
      <><span>{t.pwa.iosStep1}</span><StepIcon kind="share" /></>,
      <><span>{t.pwa.iosStep2}</span><StepIcon kind="plus-square" /><strong>{t.pwa.iosHomeScreen}</strong></>,
      <><span>{t.pwa.iosStep3}</span><strong className="install-accent-word">{t.pwa.iosAdd}</strong></>,
    ];
  }
  if (device === "mac") {
    return [
      <><span>{t.pwa.macStep1}</span><strong>{t.pwa.macFile}</strong></>,
      <><span>{t.pwa.macStep2}</span><StepIcon kind="plus-square" /><strong>{t.pwa.macDock}</strong></>,
      <><span>{t.pwa.macStep3}</span><strong className="install-accent-word">{t.pwa.iosAdd}</strong></>,
    ];
  }
  if (device === "android") {
    return [
      <><span>{t.pwa.androidStep1}</span><StepIcon kind="menu-dots" /></>,
      <><span>{t.pwa.androidStep2}</span><StepIcon kind="plus-square" /><strong>{t.pwa.androidAction}</strong></>,
      <><span>{t.pwa.androidStep3}</span><strong className="install-accent-word">{t.pwa.confirmAction}</strong></>,
    ];
  }
  if (device === "desktop") {
    return [
      <><span>{t.pwa.desktopStep1}</span><StepIcon kind="download" /><strong>{t.pwa.desktopIcon}</strong></>,
      <><span>{t.pwa.desktopStep2}</span><strong>{t.pwa.desktopAction}</strong></>,
      <><span>{t.pwa.desktopStep3}</span><strong className="install-accent-word">{t.pwa.confirmAction}</strong></>,
    ];
  }
  return [
    <><span>{t.pwa.inAppStep1}</span><StepIcon kind="external" /><strong>{t.pwa.inAppOpen}</strong></>,
    <><span>{t.pwa.inAppStep2}</span><strong>{t.pwa.inAppBrowsers}</strong></>,
    <><span>{t.pwa.inAppStep3}</span></>,
  ];
}

export function InstallGuideSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const { installPrompt, isInstalled, isInstalling, promptInstall } = usePWA();
  const showToast = useToast((s) => s.show);
  const [device, setDevice] = useState<InstallPlatform>(detectInstallPlatform);

  const installUrl = typeof window !== "undefined" ? `${window.location.origin}/` : "https://open-gomoku.pages.dev/";
  const subtitles: Record<InstallPlatform, string> = {
    ios: t.pwa.iosGuide,
    mac: t.pwa.macGuide,
    desktop: t.pwa.desktopGuide,
    android: t.pwa.androidGuide,
    inApp: t.pwa.inAppGuide,
  };

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(installUrl);
      showToast(t.pwa.linkCopied);
    } catch {
      const input = document.createElement("input");
      input.value = installUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast(t.pwa.linkCopied);
    }
  }

  async function handleShare() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: t.common.brandTitle, url: installUrl });
        showToast(t.pwa.sharedDone);
        return;
      } catch {
        // User cancelled or share failed; fall back silently.
      }
    }
    await handleCopy();
  }

  const steps = buildSteps(device, t);

  return (
    <ResponsiveDialog
      open={open}
      onClose={onClose}
      title={t.pwa.installAction}
      className="install-guide-sheet"
      layerClassName="install-layer"
    >
      <div className="install-hero">
        <img src="/icon-192.png" alt="" width={48} height={48} className="install-hero-icon" />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--ink)" }}>
            {t.common.brandTitle}
          </div>
          <div style={{ fontSize: "0.82rem", color: "var(--ink-muted)", marginTop: 2 }}>
            {subtitles[device]}
          </div>
        </div>
      </div>

      {isInstalled ? (
        <div className="install-installed-badge" role="status">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{t.pwa.installedNote}</span>
        </div>
      ) : (
        installPrompt && (
          <button
            type="button"
            className="btn-primary"
            style={{ width: "100%", marginBottom: 14 }}
            aria-busy={isInstalling || undefined}
            disabled={isInstalling}
            onClick={() => void promptInstall()}
          >
            {isInstalling && <span className="async-spinner" />}
            <span>{t.pwa.installAction}</span>
          </button>
        )
      )}

      <ol className="install-steps" data-platform={device}>
        {steps.map((content, idx) => (
          <li key={idx} className="install-step">
            <span className="install-step-num" aria-hidden="true">{idx + 1}</span>
            <div className="install-step-body">{content}</div>
          </li>
        ))}
      </ol>

      {device === "ios" && (
        <div className="install-safari-arrow" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </div>
      )}

      <label className="install-field-label" htmlFor="gomoku-install-platform">
        {t.pwa.deviceLabel}
      </label>
      <select
        id="gomoku-install-platform"
        className="install-select"
        value={device}
        onChange={(e) => setDevice(e.target.value as InstallPlatform)}
      >
        <option value="ios">{"iPhone / iPad · Safari"}</option>
        <option value="mac">{"macOS · Safari"}</option>
        <option value="desktop">{"Desktop · Chrome / Edge"}</option>
        <option value="android">{"Android · Chrome"}</option>
        <option value="inApp">{t.pwa.inAppBrowser}</option>
      </select>

      <span className="install-field-label">{t.pwa.copyLink}</span>
      <button type="button" className="copy-link-row" onClick={() => void handleCopy()}>
        <span className="copy-link-url">{installUrl}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "var(--accent)" }}>
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      </button>

      {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
        <button
          type="button"
          className="btn-secondary"
          style={{ width: "100%", marginTop: 10, height: 40 }}
          onClick={() => void handleShare()}
        >
          {t.pwa.shareLink}
        </button>
      )}
    </ResponsiveDialog>
  );
}
