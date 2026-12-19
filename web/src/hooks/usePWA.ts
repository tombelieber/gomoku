import { create } from "zustand";
import { registerSW } from "virtual:pwa-register";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export type InstallPlatform = "ios" | "mac" | "desktop" | "android" | "inApp";

const DISMISSED_KEY = "pwa-install-dismissed";

export function isStandaloneInstalled(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function detectInstallPlatform(): InstallPlatform {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent;
  if (/Instagram|FBAN|FBAV|Line\//i.test(ua)) return "inApp";
  if (/Android/i.test(ua)) return "android";
  if (
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  ) {
    return "ios";
  }
  return /Macintosh.*Safari/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua) ? "mac" : "desktop";
}

interface PWAState {
  installPrompt: BeforeInstallPromptEvent | null;
  needsUpdate: boolean;
  dismissed: boolean;
  isIOS: boolean;
  isInstalled: boolean;
  showIOSGuide: boolean;
  isInstalling: boolean;
  promptInstall: () => Promise<void>;
  updateApp: () => void;
  dismiss: () => void;
  setShowIOSGuide: (show: boolean) => void;
}

export const usePWA = create<PWAState>((set, get) => ({
  installPrompt: null,
  needsUpdate: false,
  dismissed: typeof localStorage !== "undefined" && localStorage.getItem(DISMISSED_KEY) === "1",
  isIOS: detectInstallPlatform() === "ios",
  isInstalled: isStandaloneInstalled(),
  showIOSGuide: false,
  isInstalling: false,

  promptInstall: async () => {
    const { installPrompt, isInstalling } = get();
    if (!installPrompt || isInstalling) return;
    set({ isInstalling: true });
    try {
      await installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      if (outcome === "accepted") {
        set({ installPrompt: null, isInstalled: true });
      }
    } finally {
      set({ isInstalling: false });
    }
  },

  updateApp: () => {
    _updateSW?.(true);
  },

  dismiss: () => {
    set({ dismissed: true });
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
  },

  setShowIOSGuide: (show: boolean) => set({ showIOSGuide: show }),
}));

let _updateSW: ((reloadPage?: boolean) => Promise<void>) | null = null;

_updateSW = registerSW({
  onNeedRefresh() {
    usePWA.setState({ needsUpdate: true });
  },
  onOfflineReady() {},
});

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  usePWA.setState({ installPrompt: e as BeforeInstallPromptEvent });
});

window.addEventListener("appinstalled", () => {
  usePWA.setState({ installPrompt: null, isInstalled: true });
});
