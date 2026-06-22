export const CHAPTER_TO_UNIT_NUM = {
  1: 1, 2: 2, 3: 2, 4: 2, 5: 2,
  6: 3, 7: 3, 8: 3,
  9: 4,
  10: 5, 11: 5, 12: 5, 13: 5, 14: 5,
  15: 6, 16: 6, 17: 6
};

export const TRANSLATIONS = {
  en: {
    appName: "Eco. 303",
    studyGuide: "Grade XI Study Guide",
    muteSounds: "Mute sounds",
    unmuteSounds: "Unmute sounds",
    soundOn: "Sound on",
    soundOff: "Sound off",
    yourProgress: "Your progress",
    searchPlaceholder: "Search all chapters... (/)",
    overview: "Overview",
    saved: "Saved",
    results: (n) => `${n} result${n !== 1 ? "s" : ""}`,
    chShort: "Ch.",

    backToOverview: "Back to overview",
    allChapters: "All chapters",
    allChaptersDesc: "Every chapter of Eco. 303, in curriculum order.",
    browseByUnit: "Browse by unit",
    browseByUnitDesc: "Six units group the seventeen chapters of the syllabus.",
    nepalCurriculum: "Nepal Curriculum · 160 Teaching Hours",
    heroTitle: "Economics, Grade XI",
    heroDesc: "Complete theory notes and worked exercise answers for all seventeen chapters of Eco. 303 — from market equilibrium through differential calculus. Track what you've covered and bookmark the lines you'll need again before the exam.",
    statChapters: "Chapters",
    statCompleted: "Completed",
    statUnits: "Units",
    continueWhereLeftOff: "Continue where you left off",
    chapterWord: "Chapter",
    minRead: (n) => `${n} min read`,
    min: (n) => `${n} min`,

    savedLines: "Saved lines",
    noBookmarksYet: "Nothing bookmarked yet — hover any line in a chapter and tap the bookmark icon.",
    bookmarkedItems: (n) => `${n} bookmarked item${n !== 1 ? "s" : ""}, most recent first.`,

    completed: "Completed",
    markComplete: "Mark complete",
    previous: "Previous",
    next: "Next",
    chapterOf: (id, total) => `Chapter ${id} of ${total}`,
    allDoneTitle: "All 17 chapters complete! 🎉",
    allDoneDesc: "You've covered the entire syllabus.",

    splashTitle: "Economics Notes",
    splashSubtitle: "Class 11 · Eco. 303",
    madeBy: "Made by",

    footerCredit: "Economics Notes · Class 11 — Made by",

    removeBookmark: "Remove bookmark",
    addBookmark: "Add bookmark",
    loadingProgress: "Loading your progress…",

    langToggleLabel: "नेपाली",

    units: {
      1: { label: "Unit 1", title: "Foundations of Economics" },
      2: { label: "Unit 2", title: "Microeconomics" },
      3: { label: "Unit 3", title: "Macroeconomics" },
      4: { label: "Unit 4", title: "Development Economics" },
      5: { label: "Unit 5", title: "The Nepalese Economy" },
      6: { label: "Unit 6", title: "Quantitative Techniques" }
    }
  },

  ne: {
    appName: "Eco. 303",
    studyGuide: "कक्षा ११ अध्ययन सामग्री",
    muteSounds: "आवाज बन्द गर्नुहोस्",
    unmuteSounds: "आवाज खोल्नुहोस्",
    soundOn: "आवाज खुला",
    soundOff: "आवाज बन्द",
    yourProgress: "तपाईंको प्रगति",
    searchPlaceholder: "सबै च्याप्टर खोज्नुहोस्... (/)",
    overview: "परिचय",
    saved: "सेभ गरिएका",
    results: (n) => `${n} नतिजा`,
    chShort: "अध्याय",

    backToOverview: "परिचयमा फर्कनुहोस्",
    allChapters: "सबै अध्यायहरू",
    allChaptersDesc: "पाठ्यक्रम अनुसार Eco. 303 का सबै अध्यायहरू।",
    browseByUnit: "एकाइ अनुसार हेर्नुहोस्",
    browseByUnitDesc: "पाठ्यक्रमका सत्र अध्यायहरूलाई छ एकाइमा विभाजन गरिएको छ।",
    nepalCurriculum: "नेपाल पाठ्यक्रम · १६० शिक्षण घण्टा",
    heroTitle: "अर्थशास्त्र, कक्षा ११",
    heroDesc: "Eco. 303 का सत्रै अध्यायको पूर्ण सैद्धान्तिक नोट्स र अभ्यास प्रश्नका उत्तरहरू — बजार सन्तुलनदेखि अवकल गणित (differential calculus) सम्म। तपाईंले के पढिसक्नुभयो ट्र्याक गर्नुहोस् र परीक्षाअघि फेरि चाहिने पंक्तिहरू बुकमार्क गर्नुहोस्।",
    statChapters: "अध्यायहरू",
    statCompleted: "पूरा भएका",
    statUnits: "एकाइहरू",
    continueWhereLeftOff: "जहाँबाट छोडेका थिए त्यहीँबाट जारी राख्नुहोस्",
    chapterWord: "अध्याय",
    minRead: (n) => `${n} मिनेट पढाइ`,
    min: (n) => `${n} मिनेट`,

    savedLines: "सेभ गरिएका पंक्तिहरू",
    noBookmarksYet: "अहिलेसम्म कुनै बुकमार्क छैन — कुनै पनि अध्यायमा एउटा पंक्तिमा माउस लैजानुहोस् र बुकमार्क आइकनमा थिच्नुहोस्।",
    bookmarkedItems: (n) => `${n} वटा बुकमार्क गरिएको, पछिल्लो अगाडि।`,

    completed: "पूरा भयो",
    markComplete: "पूरा भएको चिन्ह लगाउनुहोस्",
    previous: "अघिल्लो",
    next: "अर्को",
    chapterOf: (id, total) => `अध्याय ${id} / ${total}`,
    allDoneTitle: "सबै १७ अध्याय पूरा भयो! 🎉",
    allDoneDesc: "तपाईंले सम्पूर्ण पाठ्यक्रम पूरा गर्नुभयो।",

    splashTitle: "अर्थशास्त्र नोट्स",
    splashSubtitle: "कक्षा ११ · Eco. 303",
    madeBy: "बनाउने:",

    footerCredit: "अर्थशास्त्र नोट्स · कक्षा ११ — बनाउने",

    removeBookmark: "बुकमार्क हटाउनुहोस्",
    addBookmark: "बुकमार्क थप्नुहोस्",
    loadingProgress: "तपाईंको प्रगति लोड हुँदैछ…",

    langToggleLabel: "English",

    units: {
      1: { label: "एकाइ १", title: "अर्थशास्त्रको आधार" },
      2: { label: "एकाइ २", title: "व्यष्टि अर्थशास्त्र" },
      3: { label: "एकाइ ३", title: "समष्टि अर्थशास्त्र" },
      4: { label: "एकाइ ४", title: "विकास अर्थशास्त्र" },
      5: { label: "एकाइ ५", title: "नेपालको अर्थतन्त्र" },
      6: { label: "एकाइ ६", title: "परिमाणात्मक प्रविधि" }
    }
  }
};

export function t(lang, key, ...args) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const val = dict[key];
  if (typeof val === "function") return val(...args);
  return val !== undefined ? val : (TRANSLATIONS.en[key] || key);
}

export function getUnit(lang, chapterId) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const unitNum = CHAPTER_TO_UNIT_NUM[chapterId];
  return dict.units[unitNum] || { label: "", title: "" };
}
