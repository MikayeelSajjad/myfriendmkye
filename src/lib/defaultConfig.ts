import type { SiteConfig } from "./types";

export const defaultConfig: SiteConfig = {
  general: {
    recipientName: "My Love",
    passcode: "2007",
    siteTitle: "Happy Birthday 🎂",
    primaryColor: "#e91e8c",
    secondaryColor: "#ff6fb7",
    bgMusicUrl: "",
    welcomeImageUrl: "",
    showMusicToggle: true,
    showLanguagePill: false,
    languageLabel: "EN",
  },

  balloons: {
    heading: "A little something for you…",
    words: ["You", "are", "so", "special"],
  },

  cake: {
    heading: "Make a Wish 🎂",
    wishText: "Close your eyes & make a wish",
  },

  bouquet: {
    heading: "A Bouquet of Love 💐",
    bouquetImageUrl: "",
    loveNotes: [
      { id: "ln-1", text: "Forever yours 🤍" },
      { id: "ln-2", text: "You make my world beautiful" },
      { id: "ln-3", text: "You are my sunshine ☀️" },
      { id: "ln-4", text: "Happy Birthday My Love 💗" },
      { id: "ln-5", text: "I'm lucky to have you 🥺" },
      { id: "ln-6", text: "You are my favorite person 💕" },
    ],
  },

  polaroids: {
    heading: "Our Memories 📸",
    subtitle: "Swipe through our favorite moments",
    cards: [
      { id: "pc-1", imageUrl: "", caption: "Happy Birthday! 🎂" },
      { id: "pc-2", imageUrl: "", caption: "Celebrating you 🎉" },
      { id: "pc-3", imageUrl: "", caption: "My favorite smile 😊" },
      { id: "pc-4", imageUrl: "", caption: "Together forever 💕" },
    ],
  },

  letter: {
    heading: "A Letter For You 💌",
    tapHint: "Tap to open",
    greeting: "My Dearest Love,",
    body: `Today is your special day, and I want you to know just how much you mean to me.

From the moment you came into my life, everything changed for the better. Your smile lights up my darkest days, your laugh is my favorite melody, and your love is the greatest gift I've ever received.

Every moment with you feels like a beautiful dream that I never want to wake up from. You've taught me what it means to truly love and be loved in return.

On this birthday, I wish you all the happiness in the world — because that's exactly what you deserve. May this year bring you endless joy, beautiful surprises, and all the love your heart can hold.

Happy Birthday, my love. Here's to many more birthdays together. 🎂💕`,
    signature: "Forever & Always Yours ❤️",
    typingSpeed: 30,
  },

  finale: {
    heading: "One Last Surprise… 🎁",
    tapHint: "Tap to reveal",
    title: "Happy Birthday! 🎉",
    message:
      "Thank you for being the most amazing person in my life. I love you more than words could ever say. Here's to another year of love, laughter, and beautiful memories together. 💖",
    mediaUrl: "",
    ctaLabel: "",
    ctaUrl: "",
  },
};
