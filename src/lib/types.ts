// ─── Birthday Surprise App — Type Definitions ───

export interface LoveNote {
  id: string;
  text: string;
}

export interface PolaroidCard {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface SiteConfig {
  general: {
    recipientName: string;
    passcode: string;
    siteTitle: string;
    primaryColor: string;
    secondaryColor: string;
    bgMusicUrl: string;
    welcomeImageUrl: string;
    showMusicToggle: boolean;
    showLanguagePill: boolean;
    languageLabel: string;
  };

  balloons: {
    heading: string;
    words: [string, string, string, string];
  };

  cake: {
    heading: string;
    wishText: string;
  };

  bouquet: {
    heading: string;
    bouquetImageUrl: string;
    loveNotes: LoveNote[];
  };

  polaroids: {
    heading: string;
    subtitle: string;
    cards: PolaroidCard[];
  };

  letter: {
    heading: string;
    tapHint: string;
    greeting: string;
    body: string;
    signature: string;
    typingSpeed: number;
  };

  finale: {
    heading: string;
    tapHint: string;
    title: string;
    message: string;
    mediaUrl: string;
    ctaLabel: string;
    ctaUrl: string;
  };
}
