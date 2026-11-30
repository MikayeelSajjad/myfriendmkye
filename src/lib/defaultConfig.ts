import type { SiteConfig } from "./types";

export const defaultConfig: SiteConfig = {
  general: {
    recipientName: "Bro",
    passcode: "2007",
    siteTitle: "Level Up! Happy Birthday ⚡",
    primaryColor: "#38bdf8",
    secondaryColor: "#8b5cf6",
    bgMusicUrl: "",
    welcomeImageUrl: "",
    showMusicToggle: true,
    showLanguagePill: false,
    languageLabel: "JP",
  },

  balloons: {
    heading: "Unlock Your Power-Ups…",
    words: ["Fearless", "Unstoppable", "Legendary", "Goated"],
  },

  cake: {
    heading: "Level Up Day ⚡",
    wishText: "Make your next arc legendary",
  },

  bouquet: {
    heading: "Bro Code & Aura ⚡",
    bouquetImageUrl: "",
    loveNotes: [
      { id: "ln-1", text: "Day-one nakama 🤜🤛" },
      { id: "ln-2", text: "Built different, always 🔥" },
      { id: "ln-3", text: "Main character energy ⚡" },
      { id: "ln-4", text: "Happy Level-Up Day 🎂" },
      { id: "ln-5", text: "Got your back, always 🛡️" },
      { id: "ln-6", text: "Goated since day one 👑" },
    ],
  },

  polaroids: {
    heading: "Arc Highlights 📸",
    subtitle: "Swipe through the squad memories",
    cards: [
      { id: "pc-1", imageUrl: "", caption: "Level Up Day! ⚡" },
      { id: "pc-2", imageUrl: "", caption: "Squad Mode Activated 🔥" },
      { id: "pc-3", imageUrl: "", caption: "Unbeatable Duo 🤜🤛" },
      { id: "pc-4", imageUrl: "", caption: "Next Arc: Legendary 👑" },
    ],
  },

  letter: {
    heading: "A Scroll For You 📜",
    tapHint: "Tap the seal to unseal",
    greeting: "Yo Bro,",
    body: `Today you officially level up, and I had to put together something worthy of the day.

From all the crazy laughs, late-night grind sessions, and unforgettable memories we've stacked up — having a friend like you in my corner makes every arc way better.

No matter how tough the boss fights get, you always show up strong, stay loyal, and bring real main-character energy to the squad.

This year, I'm wishing you massive wins, clutch moments, good health, and nothing but peak days ahead. Keep aiming higher and breaking limits.

Happy Birthday, legend. Let's make this next chapter unforgettable. ⚡🔥`,
    signature: "Your Day-One Nakama 🤜🤛",
    typingSpeed: 26,
  },

  finale: {
    heading: "Final Drop… 🎁",
    tapHint: "Tap to unbox the drop",
    title: "Happy Birthday, Legend! 🔥",
    message:
      "Thanks for being one of the realest friends out there. Here's to another year of big wins, epic memories, and leveling up to new heights. Stay unstoppable, bro. ⚡👑",
    mediaUrl: "",
    ctaLabel: "",
    ctaUrl: "",
  },
};
