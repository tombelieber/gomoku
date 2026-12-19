export interface Translation {
  common: {
    appTitle: string;
    brandTitle: string;
  };
  game: {
    difficulty: {
      easy: string;
      medium: string;
      hard: string;
      expert: string;
      master: string;
    };
    status: {
      blackWins: string;
      whiteWins: string;
      draw: string;
      yourTurnBlack: string;
      yourTurnWhite: string;
    };
    controls: {
      undo: string;
      newGame: string;
      start: string;
      moveCount: string;
    };
    ai: {
      thinking: string;
    };
    loading: string;
  };
  history: {
    panel: {
      header: string;
    };
    labels: {
      won: string;
      lost: string;
      draw: string;
    };
    dates: {
      today: string;
      yesterday: string;
    };
    moves: string;
    back: string;
  };
  gameEnd: {
    win: string;
    lose: string;
    draw: string;
    playAgain: string;
    review: string;
    displayChar: {
      win: string;
      lose: string;
      draw: string;
    };
  };
  replay: {
    step: string; // e.g. "Move {0} / {1}" — {0}=current, {1}=total
  };
  footer: {
    madeWith: string;
    by: string;
    starOnGithub: string;
  };
  stats: {
    title: string;
  };
  settings: {
    title: string;
    difficulty: string;
    language: string;
    playAs: string;
    playFirst: string;
    playSecond: string;
    theme: string;
    themeAuto: string;
    themeLight: string;
    themeDark: string;
  };
  pwa: {
    installTitle: string;
    installAction: string;
    iosGuide: string;
    updateAvailable: string;
    updateAction: string;
    dismiss: string;
    installed: string;
    installedNote: string;
    iosStep1: string;
    iosStep2: string;
    iosHomeScreen: string;
    iosStep3: string;
    iosAdd: string;
    macGuide: string;
    macStep1: string;
    macFile: string;
    macStep2: string;
    macDock: string;
    macStep3: string;
    desktopGuide: string;
    desktopStep1: string;
    desktopIcon: string;
    desktopStep2: string;
    desktopAction: string;
    desktopStep3: string;
    androidGuide: string;
    androidStep1: string;
    androidStep2: string;
    androidAction: string;
    androidStep3: string;
    confirmAction: string;
    inAppGuide: string;
    inAppStep1: string;
    inAppOpen: string;
    inAppStep2: string;
    inAppBrowsers: string;
    inAppStep3: string;
    deviceLabel: string;
    inAppBrowser: string;
    copyLink: string;
    linkCopied: string;
    shareLink: string;
    sharedDone: string;
    close: string;
  };
}

export const SUPPORTED_LOCALES = [
  "en", "zh-TW", "zh-CN", "ja", "ko", "de", "es", "fr", "pt", "it", "nl",
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  "zh-TW": "繁體中文",
  "zh-CN": "简体中文",
  ja: "日本語",
  ko: "한국어",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  pt: "Português",
  it: "Italiano",
  nl: "Nederlands",
};
