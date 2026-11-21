
type Language = "en" | "hi" | "pa";

const weatherTerms: Record<string, Record<Language, string>> = {
  "no rain": {
    en: "No rain",
    hi: "बारिश नहीं",
    pa: "ਮੀਂਹ ਨਹੀਂ",
  },
  "light": {
    en: "Light",
    hi: "हल्की",
    pa: "ਹਲਕਾ",
  },
  "moderate": {
    en: "Moderate",
    hi: "मध्यम",
    pa: "ਦਰਮਿਆਨਾ",
  },
  "heavy": {
    en: "Heavy",
    hi: "तेज़",
    pa: "ਤੇਜ਼",
  },
  "very heavy": {
    en: "Very heavy",
    hi: "बहुत तेज़",
    pa: "ਬਹੁਤ ਤੇਜ਼",
  },
  "extremely heavy": {
    en: "Extremely heavy",
    hi: "अत्यधिक तेज़",
    pa: "ਬੇਹੱਦ ਤੇਜ਼",
  },
  "unlikely": {
    en: "Unlikely",
    hi: "संभावना कम है",
    pa: "ਸੰਭਾਵਨਾ ਘੱਟ ਹੈ",
  },
  "most likely": {
    en: "Most likely",
    hi: "बहुत अधिक संभावना",
    pa: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਸੰਭਾਵਨਾ",
  },
  "good": {
    en: "Good",
    hi: "अच्छा",
    pa: "ਚੰਗਾ",
  },
  "acceptable": {
    en: "Acceptable",
    hi: "ठीक है",
    pa: "ਠੀਕ ਹੈ",
  },
  "poor": {
    en: "Poor",
    hi: "अनुकूल नहीं",
    pa: "ਠੀਕ ਨਹੀਂ",
  },
};

const cropTranslations: Record<string, Record<Language, string>> = {
  wheat: {
    en: "Wheat",
    hi: "गेहूँ",
    pa: "ਕਣਕ",
  },
  rice: {
    en: "Rice",
    hi: "धान",
    pa: "ਝੋਨਾ",
  },
  potato: {
    en: "Potato",
    hi: "आलू",
    pa: "ਆਲੂ",
  },
  tomato: {
    en: "Tomato",
    hi: "टमाटर",
    pa: "ਟਮਾਟਰ",
  },
  maize: {
    en: "Maize",
    hi: "मक्का",
    pa: "ਮੱਕੀ",
  },
};


export const cropStageTranslations: Record<
  string,
  { en: string; hi: string; pa: string }
> = {
  // Common stages
  "establishment": {
    en: "Establishment",
    hi: "स्थापना अवस्था",
    pa: "ਸਥਾਪਨਾ ਅਵਸਥਾ",
  },
  "vegetative": {
    en: "Vegetative",
    hi: "वानस्पतिक अवस्था",
    pa: "ਵਾਧੇ ਦੀ ਅਵਸਥਾ",
  },
  "tillering": {
    en: "Tillering",
    hi: "कल्ले निकलने की अवस्था",
    pa: "ਫੁੱਟਾਂ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ",
  },
  "flowering": {
    en: "Flowering",
    hi: "फूल आने की अवस्था",
    pa: "ਫੁੱਲ ਆਉਣ ਦੀ ਅਵਸਥਾ",
  },
  "grain filling": {
    en: "Grain Filling",
    hi: "दाना भरने की अवस्था",
    pa: "ਦਾਣੇ ਭਰਨ ਦੀ ਅਵਸਥਾ",
  },
  "maturity": {
    en: "Maturity",
    hi: "परिपक्वता अवस्था",
    pa: "ਪੱਕਣ ਦੀ ਅਵਸਥਾ",
  },
  "harvest": {
    en: "Harvest",
    hi: "कटाई",
    pa: "ਵਾਢੀ",
  },
  "dormancy": {
    en: "Dormancy",
    hi: "सुप्त अवस्था",
    pa: "ਸੁਪਤ ਅਵਸਥਾ",
  },
  "active growth": {
    en: "Active Growth",
    hi: "सक्रिय वृद्धि अवस्था",
    pa: "ਸਰਗਰਮ ਵਾਧੇ ਦੀ ਅਵਸਥਾ",
  },

  // Wheat
  "crown root initiation": {
    en: "Crown Root Initiation",
    hi: "मुकुट जड़ निकलने की अवस्था ",
    pa: "ਤਾਜ ਜੜ੍ਹ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ ",
  },
  "jointing/booting": {
    en: "Jointing/Booting",
    hi: "तना गांठ बनने और बालियां निकलने की तैयारी की अवस्था",
    pa: "ਤਣੇ ਦੀ ਗੰਢ ਬਣਨ ਅਤੇ ਸਿੱਟਾ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਅਵਸਥਾ",
  },
  "heading/flowering": {
    en: "Heading/Flowering",
    hi: "बालियां निकलने और फूल आने की अवस्था",
    pa: "ਸਿੱਟੇ ਨਿਕਲਣ ਅਤੇ ਫੁੱਲ ਆਉਣ ਦੀ ਅਵਸਥਾ",
  },

  // Rice
  "panicle initiation": {
    en: "Panicle Initiation",
    hi: "बाली बनने की शुरुआत",
    pa: "ਸਿੱਟਾ ਬਣਨ ਦੀ ਸ਼ੁਰੂਆਤ",
  },

  // Maize
  "pre-tasselling": {
    en: "Pre-tasselling",
    hi: "टैसल निकलने से पहले की अवस्था",
    pa: "ਟੈਸਲ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਅਵਸਥਾ",
  },
  "tasselling": {
    en: "Tasselling",
    hi: "टैसल निकलने की अवस्था",
    pa: "ਟੈਸਲ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ",
  },
  "silking": {
    en: "Silking",
    hi: "रेशे निकलने की अवस्था",
    pa: "ਰੇਸ਼ੇ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ",
  },

  // Potato
  "stolon formation": {
    en: "Stolon Formation",
    hi: "स्टोलन बनने की अवस्था",
    pa: "ਸਟੋਲਨ ਬਣਨ ਦੀ ਅਵਸਥਾ",
  },
  "tuber initiation": {
    en: "Tuber Initiation",
    hi: "कंद बनने की शुरुआत",
    pa: "ਗੰਢਾਂ ਬਣਨ ਦੀ ਸ਼ੁਰੂਆਤ",
  },
  "tuber bulking": {
    en: "Tuber Bulking",
    hi: "कंदों के आकार बढ़ने की अवस्था",
    pa: "ਗੰਢਾਂ ਦੇ ਆਕਾਰ ਵਧਣ ਦੀ ਅਵਸਥਾ",
  },

  // Sugarcane
  "grand growth": {
    en: "Grand Growth",
    hi: "तीव्र वृद्धि अवस्था",
    pa: "ਤੇਜ਼ ਵਾਧੇ ਦੀ ਅਵਸਥਾ",
  },

  // Tomato and Apple
  "fruit set": {
    en: "Fruit Set",
    hi: "फल बनने की शुरुआत",
    pa: "ਫਲ ਲੱਗਣ ਦੀ ਸ਼ੁਰੂਆਤ",
  },
  "fruit development": {
    en: "Fruit Development",
    hi: "फल विकास अवस्था",
    pa: "ਫਲਾਂ ਦੇ ਵਿਕਾਸ ਦੀ ਅਵਸਥਾ",
  },
};

// Common alternative names used by the rule engine or UI
const cropStageAliases: Record<string, string> = {
  "sown": "establishment",
  "sowing": "establishment",
  "germination": "establishment",
  "emergence": "establishment",
  "transplanting": "establishment",
  "planting": "establishment",

  "cri": "crown root initiation",

  "mature": "maturity",
  "ripening": "maturity",

  "harvesting": "harvest",

  "grain filling stage": "grain filling",
  "milk stage": "grain filling",
  "dough stage": "grain filling",

  "tuber development": "tuber bulking",

  "knee high": "vegetative",

  "tasseling": "tasselling",
  "pre tasseling": "pre-tasselling",

  "fruiting": "fruit development",
};

export function translateWeatherTerm(
  value: string | null | undefined,
  language: Language
): string {
  if (!value) return "";
  if (language === "en") return value;

  return weatherTerms[value.trim().toLowerCase()]?.[language] ?? value;
}

export function translateCrop(
  value: string | null | undefined,
  language: Language
): string {
  if (!value) return "";
  if (language === "en") return value;

  return cropTranslations[value.trim().toLowerCase()]?.[language] ?? value;
}


export const translateCropStage = (
  stage: string | null | undefined,
  language: "en" | "hi" | "pa"
): string => {
  if (!stage) return "";

  const normalized = stage
    .trim()
    .toLowerCase()
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ");

  // Resolve aliases before looking up the translation
  const canonicalStage = cropStageAliases[normalized] || normalized;

  const translation = cropStageTranslations[canonicalStage];

  // English fallback for stages not yet included
  return translation?.[language] || stage;
};

const monthNames: Record<Exclude<Language, "en">, string[]> = {
  hi: [
    "जनवरी", "फ़रवरी", "मार्च", "अप्रैल",
    "मई", "जून", "जुलाई", "अगस्त",
    "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
  ],
  pa: [
    "ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ",
    "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ",
    "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ",
  ],
};

const weekdayNames: Record<Exclude<Language, "en">, string[]> = {
  hi: [
    "रविवार", "सोमवार", "मंगलवार", "बुधवार",
    "गुरुवार", "शुक्रवार", "शनिवार",
  ],
  pa: [
    "ਐਤਵਾਰ", "ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ",
    "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ", "ਸ਼ਨੀਵਾਰ",
  ],
};

export function formatLocalizedDate(
  dateString: string,
  language: Language,
  includeYear = false
): string {
  if (!dateString) return "";

  const match = dateString.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return dateString;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  // Use UTC to prevent timezone-related date shifts.
  const date = new Date(Date.UTC(year, month - 1, day));

  if (language === "en") {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      ...(includeYear ? { year: "numeric" } : {}),
      timeZone: "UTC",
    }).format(date);
  }

  const names = monthNames[language];
  const weekdays = weekdayNames[language];

  return `${day} ${names[month - 1]}${
    includeYear ? ` ${year}` : ""
  }`;
}

export function formatLocalizedDay(
  dateString: string,
  language: Language
): string {
  if (!dateString) return "";

  const match = dateString.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return dateString;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(Date.UTC(year, month - 1, day));

  if (language === "en") {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(date);
  }

  return `${day} ${monthNames[language][month - 1]}, ${
    weekdayNames[language][date.getUTCDay()]
  }`;
}


export function translateSprayReason(language: Language): string {
  const translations = {
    en: "Low rain risk, manageable wind/gusts, and acceptable temperature/humidity for reduced spray drift.",
    hi: "बारिश की संभावना कम है और हवा की गति ठीक है। तापमान और नमी भी छिड़काव के लिए अनुकूल हैं, जिससे दवा हवा में उड़ने की संभावना कम रहती है।",
    pa: "ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਘੱਟ ਹੈ ਅਤੇ ਹਵਾ ਦੀ ਰਫ਼ਤਾਰ ਵੀ ਠੀਕ ਹੈ। ਤਾਪਮਾਨ ਅਤੇ ਨਮੀ ਛਿੜਕਾਅ ਲਈ ਅਨੁਕੂਲ ਹਨ, ਜਿਸ ਨਾਲ ਦਵਾਈ ਹਵਾ ਵਿੱਚ ਉੱਡਣ ਦਾ ਖ਼ਤਰਾ ਘੱਟ ਰਹਿੰਦਾ ਹੈ।",
  };

  return translations[language];
}


type AdvisoryText = {
  title: string;
  message: string;
  action: string;
};

type AdvisoryLanguages = {
  hi: AdvisoryText;
  pa: AdvisoryText;
};

// WEATHER DISCLAIMER
export const weatherDisclaimerTranslations = {
  en: "Weather forecasts and agricultural advisories are based on available weather data and general agricultural recommendations. Actual field conditions may vary. Farmers should consult local agricultural experts before making important farming decisions.",

  hi: "मौसम पूर्वानुमान और कृषि सलाह उपलब्ध मौसम डेटा तथा सामान्य कृषि सिफारिशों पर आधारित हैं। खेत की वास्तविक परिस्थितियां अलग हो सकती हैं। महत्वपूर्ण कृषि निर्णय लेने से पहले किसानों को स्थानीय कृषि विशेषज्ञों से सलाह लेनी चाहिए।",

  pa: "ਮੌਸਮ ਦੀ ਭਵਿੱਖਬਾਣੀ ਅਤੇ ਖੇਤੀਬਾੜੀ ਸਲਾਹ ਉਪਲਬਧ ਮੌਸਮੀ ਜਾਣਕਾਰੀ ਅਤੇ ਆਮ ਖੇਤੀਬਾੜੀ ਸਿਫ਼ਾਰਸ਼ਾਂ 'ਤੇ ਆਧਾਰਿਤ ਹਨ। ਖੇਤ ਦੀਆਂ ਅਸਲ ਸਥਿਤੀਆਂ ਵੱਖਰੀਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮਹੱਤਵਪੂਰਨ ਖੇਤੀਬਾੜੀ ਫ਼ੈਸਲੇ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸਾਨਾਂ ਨੂੰ ਸਥਾਨਕ ਖੇਤੀ ਮਾਹਿਰਾਂ ਨਾਲ ਸਲਾਹ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ।",
};

export function translateWeatherDisclaimer(language: Language): string {
  return weatherDisclaimerTranslations[language] || weatherDisclaimerTranslations.en;
}

// WEATHER ADVISORIES
export const advisoryTranslations: Record<string, AdvisoryLanguages> = {
  moderate_rain: {
    hi: {
      title: "मध्यम वर्षा की संभावना",
      message: "पूर्वानुमान के अनुसार मध्यम वर्षा हो सकती है।",
      action: "सिंचाई और उर्वरक योजना की समीक्षा करें तथा जल निकासी के रास्ते साफ रखें।",
    },
    pa: {
      title: "ਦਰਮਿਆਨੀ ਬਾਰਿਸ਼ ਦੀ ਸੰਭਾਵਨਾ",
      message: "ਮੌਸਮ ਦੀ ਭਵਿੱਖਬਾਣੀ ਅਨੁਸਾਰ ਦਰਮਿਆਨੀ ਬਾਰਿਸ਼ ਹੋ ਸਕਦੀ ਹੈ।",
      action: "ਸਿੰਚਾਈ ਅਤੇ ਖਾਦ ਦੀ ਯੋਜਨਾ ਦੀ ਸਮੀਖਿਆ ਕਰੋ ਅਤੇ ਨਿਕਾਸੀ ਦੇ ਰਸਤੇ ਸਾਫ਼ ਰੱਖੋ।",
    },
  },

  heavy_rain: {
    hi: {
      title: "भारी वर्षा की चेतावनी",
      message: "अगले 24 घंटों में भारी वर्षा होने की संभावना है।",
      action: "जल निकासी सुनिश्चित करें और अनावश्यक खेत के काम टालें।",
    },
    pa: {
      title: "ਭਾਰੀ ਮੀਂਹ ਦੀ ਚੇਤਾਵਨੀ",
      message: "ਅਗਲੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਯਕੀਨੀ ਬਣਾਓ ਅਤੇ ਗੈਰ-ਜ਼ਰੂਰੀ ਖੇਤੀਬਾੜੀ ਕੰਮ ਟਾਲੋ।",
    },
  },

  very_heavy_rain: {
    hi: {
      title: "बहुत भारी वर्षा का जोखिम",
      message: "बहुत भारी वर्षा होने का अनुमान है।",
      action: "जलभराव और फसल गिरने से बचाव के उपाय करें।",
    },
    pa: {
      title: "ਬਹੁਤ ਭਾਰੀ ਮੀਂਹ ਦਾ ਖਤਰਾ",
      message: "ਬਹੁਤ ਭਾਰੀ ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਅਤੇ ਫ਼ਸਲ ਡਿੱਗਣ ਤੋਂ ਬਚਾਅ ਦੇ ਉਪਾਅ ਕਰੋ।",
    },
  },

  extremely_heavy_rain: {
    hi: {
      title: "अत्यधिक भारी वर्षा का जोखिम",
      message: "अत्यधिक भारी वर्षा होने की संभावना है।",
      action: "तुरंत खेत की सुरक्षा के उपाय करें और वर्षा के दौरान खेत में काम न करें।",
    },
    pa: {
      title: "ਬੇਹੱਦ ਭਾਰੀ ਮੀਂਹ ਦਾ ਖਤਰਾ",
      message: "ਬੇਹੱਦ ਭਾਰੀ ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਤੁਰੰਤ ਖੇਤ ਦੀ ਸੁਰੱਖਿਆ ਕਰੋ ਅਤੇ ਮੀਂਹ ਦੌਰਾਨ ਖੇਤ ਵਿੱਚ ਕੰਮ ਨਾ ਕਰੋ।",
    },
  },

  severe_heat: {
    hi: {
      title: "भीषण गर्मी की स्थिति",
      message: "अधिकतम तापमान बहुत अधिक रहने का अनुमान है।",
      action: "दोपहर में कठिन काम से बचें और फसल तथा पशुओं को गर्मी से बचाएं।",
    },
    pa: {
      title: "ਅਤਿ ਦੀ ਗਰਮੀ ਦੀ ਸਥਿਤੀ",
      message: "ਵੱਧ ਤੋਂ ਵੱਧ ਤਾਪਮਾਨ ਬਹੁਤ ਉੱਚਾ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਦੁਪਹਿਰ ਵੇਲੇ ਭਾਰੀ ਕੰਮ ਤੋਂ ਬਚੋ ਅਤੇ ਫ਼ਸਲਾਂ ਤੇ ਪਸ਼ੂਆਂ ਨੂੰ ਗਰਮੀ ਤੋਂ ਬਚਾਓ।",
    },
  },

  extreme_heat: {
    hi: {
      title: "अत्यधिक गर्मी",
      message: "अधिकतम तापमान बहुत अधिक रहने की संभावना है।",
      action: "खेत के काम ठंडे समय में करें और फसल में पानी की कमी पर नजर रखें।",
    },
    pa: {
      title: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਗਰਮੀ",
      message: "ਵੱਧ ਤੋਂ ਵੱਧ ਤਾਪਮਾਨ ਬਹੁਤ ਉੱਚਾ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਖੇਤ ਦੇ ਕੰਮ ਠੰਢੇ ਸਮੇਂ ਕਰੋ ਅਤੇ ਫ਼ਸਲ ਵਿੱਚ ਪਾਣੀ ਦੀ ਘਾਟ ਉੱਤੇ ਨਜ਼ਰ ਰੱਖੋ।",
    },
  },

  severe_cold: {
    hi: {
      title: "भीषण ठंड की स्थिति",
      message: "न्यूनतम तापमान बहुत कम रहने का अनुमान है।",
      action: "ठंड के प्रति संवेदनशील फसलों को सुरक्षित रखें।",
    },
    pa: {
      title: "ਸਖ਼ਤ ਠੰਢ ਦੀ ਸਥਿਤੀ",
      message: "ਘੱਟੋ-ਘੱਟ ਤਾਪਮਾਨ ਬਹੁਤ ਘੱਟ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਠੰਢ ਪ੍ਰਤੀ ਸੰਵੇਦਨਸ਼ੀਲ ਫ਼ਸਲਾਂ ਦੀ ਰੱਖਿਆ ਕਰੋ।",
    },
  },

  cold_wave: {
    hi: {
      title: "शीतलहर की स्थिति",
      message: "न्यूनतम तापमान शीतलहर के स्तर तक पहुंच सकता है।",
      action: "पाले के प्रति संवेदनशील फसलों की निगरानी करें और सुरक्षा उपाय अपनाएं।",
    },
    pa: {
      title: "ਸੀਤ ਲਹਿਰ ਦੀ ਸਥਿਤੀ",
      message: "ਘੱਟੋ-ਘੱਟ ਤਾਪਮਾਨ ਸੀਤ ਲਹਿਰ ਦੇ ਪੱਧਰ ਤੱਕ ਪਹੁੰਚ ਸਕਦਾ ਹੈ।",
      action: "ਪਾਲੇ ਪ੍ਰਤੀ ਸੰਵੇਦਨਸ਼ੀਲ ਫ਼ਸਲਾਂ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ ਅਤੇ ਬਚਾਅ ਦੇ ਉਪਾਅ ਕਰੋ।",
    },
  },

  strong_gusts: {
    hi: {
      title: "तेज हवा के झोंके",
      message: "तेज हवा के झोंके चलने की संभावना है।",
      action: "छिड़काव से बचें और फसलों तथा हल्की सामग्री को सहारा दें।",
    },
    pa: {
      title: "ਤੇਜ਼ ਹਵਾਵਾਂ ਦੇ ਝੋਕੇ",
      message: "ਤੇਜ਼ ਹਵਾਵਾਂ ਦੇ ਝੋਕੇ ਚੱਲਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਛਿੜਕਾਅ ਤੋਂ ਬਚੋ ਅਤੇ ਫ਼ਸਲਾਂ ਤੇ ਹਲਕੀ ਸਮੱਗਰੀ ਨੂੰ ਸਹਾਰਾ ਦਿਓ।",
    },
  },

  thunderstorm: {
    hi: {
      title: "आंधी-तूफान की संभावना",
      message: "गरज और बिजली के साथ तूफानी मौसम की संभावना है।",
      action: "खुले खेतों में काम न करें और पेड़ों तथा बिजली के खंभों से दूर रहें।",
    },
    pa: {
      title: "ਤੂਫ਼ਾਨ ਦੀ ਸੰਭਾਵਨਾ",
      message: "ਗਰਜ ਅਤੇ ਬਿਜਲੀ ਨਾਲ ਤੂਫ਼ਾਨੀ ਮੌਸਮ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
      action: "ਖੁੱਲ੍ਹੇ ਖੇਤਾਂ ਵਿੱਚ ਕੰਮ ਨਾ ਕਰੋ ਅਤੇ ਦਰੱਖਤਾਂ ਤੇ ਬਿਜਲੀ ਦੇ ਖੰਭਿਆਂ ਤੋਂ ਦੂਰ ਰਹੋ।",
    },
  },

  fungal_disease_weather: {
    hi: {
      title: "फफूंद रोग के लिए अनुकूल मौसम",
      message: "नमी और गीले मौसम से फफूंद रोग का खतरा बढ़ सकता है।",
      action: "फसल की नियमित जांच करें और पत्तियों पर लंबे समय तक नमी न रहने दें।",
    },
    pa: {
      title: "ਉੱਲੀ ਰੋਗ ਲਈ ਅਨੁਕੂਲ ਮੌਸਮ",
      message: "ਨਮੀ ਅਤੇ ਗਿੱਲੇ ਮੌਸਮ ਕਾਰਨ ਉੱਲੀ ਰੋਗ ਦਾ ਖਤਰਾ ਵਧ ਸਕਦਾ ਹੈ।",
      action: "ਫ਼ਸਲ ਦੀ ਨਿਯਮਿਤ ਜਾਂਚ ਕਰੋ ਅਤੇ ਪੱਤਿਆਂ ਉੱਤੇ ਲੰਬੇ ਸਮੇਂ ਤੱਕ ਨਮੀ ਨਾ ਰਹਿਣ ਦਿਓ।",
    },
  },

  potato_late_blight_risk: {
    hi: {
      title: "आलू में पछेती झुलसा रोग का खतरा",
      message: "मौसम आलू में पछेती झुलसा रोग के लिए अनुकूल हो सकता है।",
      action: "पत्तियों की जांच करें और स्थानीय कृषि विशेषज्ञ की सलाह के अनुसार बचाव करें।",
    },
    pa: {
      title: "ਆਲੂ ਵਿੱਚ ਪਿਛੇਤਾ ਝੁਲਸ ਰੋਗ ਦਾ ਖਤਰਾ",
      message: "ਮੌਸਮ ਆਲੂ ਦੇ ਪਿਛੇਤੇ ਝੁਲਸ ਰੋਗ ਲਈ ਅਨੁਕੂਲ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਪੱਤਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਸਥਾਨਕ ਖੇਤੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਅਨੁਸਾਰ ਬਚਾਅ ਕਰੋ।",
    },
  },

  tomato_early_blight_risk: {
    hi: {
      title: "टमाटर में अगेती झुलसा रोग का खतरा",
      message: "मौसम टमाटर में अगेती झुलसा रोग के लिए अनुकूल हो सकता है।",
      action: "पत्तियों पर धब्बों की जांच करें और खेत में हवा का उचित संचार बनाए रखें।",
    },
    pa: {
      title: "ਟਮਾਟਰ ਵਿੱਚ ਅਗੇਤਾ ਝੁਲਸ ਰੋਗ ਦਾ ਖਤਰਾ",
      message: "ਮੌਸਮ ਟਮਾਟਰ ਦੇ ਅਗੇਤੇ ਝੁਲਸ ਰੋਗ ਲਈ ਅਨੁਕੂਲ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਪੱਤਿਆਂ ਉੱਤੇ ਧੱਬਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਖੇਤ ਵਿੱਚ ਹਵਾ ਦਾ ਸਹੀ ਸੰਚਾਰ ਬਣਾਈ ਰੱਖੋ।",
    },
  },

  tomato_damping_off_risk: {
    hi: {
      title: "टमाटर की पौध में गलन रोग का खतरा",
      message: "ठंडा और नम मौसम पौध में गलन रोग को बढ़ावा दे सकता है।",
      action: "जलभराव रोकें, जल निकासी बनाए रखें और पौधों को बहुत घना न लगाएं।",
    },
    pa: {
      title: "ਟਮਾਟਰ ਦੀ ਪਨੀਰੀ ਵਿੱਚ ਗਲਣ ਰੋਗ ਦਾ ਖਤਰਾ",
      message: "ਠੰਢਾ ਅਤੇ ਨਮੀ ਵਾਲਾ ਮੌਸਮ ਪਨੀਰੀ ਵਿੱਚ ਗਲਣ ਰੋਗ ਨੂੰ ਵਧਾ ਸਕਦਾ ਹੈ।",
      action: "ਪਾਣੀ ਖੜ੍ਹਾ ਨਾ ਹੋਣ ਦਿਓ, ਨਿਕਾਸੀ ਬਣਾਈ ਰੱਖੋ ਅਤੇ ਪੌਦਿਆਂ ਨੂੰ ਸੰਘਣਾ ਨਾ ਲਗਾਓ।",
    },
  },

  cucurbit_downy_mildew_risk: {
    hi: {
      title: "बेल वाली फसलों में डाउनी मिल्ड्यू का खतरा",
      message: "मध्यम तापमान, अधिक नमी और गीला मौसम रोग का खतरा बढ़ा सकते हैं।",
      action: "पत्तियों की जांच करें, ऊपर से सिंचाई से बचें और हवा का संचार बनाए रखें।",
    },
    pa: {
      title: "ਵੇਲ ਵਾਲੀਆਂ ਫ਼ਸਲਾਂ ਵਿੱਚ ਡਾਊਨੀ ਮਿਲਡਿਊ ਦਾ ਖਤਰਾ",
      message: "ਦਰਮਿਆਨਾ ਤਾਪਮਾਨ, ਵੱਧ ਨਮੀ ਅਤੇ ਗਿੱਲਾ ਮੌਸਮ ਰੋਗ ਦਾ ਖਤਰਾ ਵਧਾ ਸਕਦੇ ਹਨ।",
      action: "ਪੱਤਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ, ਉੱਪਰੋਂ ਸਿੰਚਾਈ ਤੋਂ ਬਚੋ ਅਤੇ ਹਵਾ ਦਾ ਸੰਚਾਰ ਬਣਾਈ ਰੱਖੋ।",
    },
  },

  tea_humid_wet_weather_risk: {
    hi: {
      title: "चाय की फसल में लगातार नम मौसम",
      message: "गर्म, नम और गीली परिस्थितियां लगातार बनी रह सकती हैं।",
      action: "खेत की निगरानी बढ़ाएं और पौधों की छंटाई तथा जल निकासी का ध्यान रखें।",
    },
    pa: {
      title: "ਚਾਹ ਦੀ ਫ਼ਸਲ ਵਿੱਚ ਲਗਾਤਾਰ ਨਮੀ ਵਾਲਾ ਮੌਸਮ",
      message: "ਗਰਮ, ਨਮੀ ਵਾਲੀਆਂ ਅਤੇ ਗਿੱਲੀਆਂ ਸਥਿਤੀਆਂ ਲਗਾਤਾਰ ਰਹਿ ਸਕਦੀਆਂ ਹਨ।",
      action: "ਖੇਤ ਦੀ ਨਿਗਰਾਨੀ ਵਧਾਓ ਅਤੇ ਛਾਂਗਾਈ ਤੇ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਦਾ ਧਿਆਨ ਰੱਖੋ।",
    },
  },

  potato_temperature_stress: {
    hi: {
      title: "आलू में तापमान तनाव",
      message: "मौजूदा तापमान आलू की वृद्धि को प्रभावित कर सकता है।",
      action: "मिट्टी की नमी बनाए रखें और फसल की नियमित निगरानी करें।",
    },
    pa: {
      title: "ਆਲੂ ਵਿੱਚ ਤਾਪਮਾਨ ਦਾ ਤਣਾਅ",
      message: "ਮੌਜੂਦਾ ਤਾਪਮਾਨ ਆਲੂ ਦੇ ਵਾਧੇ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰ ਸਕਦਾ ਹੈ।",
      action: "ਮਿੱਟੀ ਵਿੱਚ ਨਮੀ ਬਣਾਈ ਰੱਖੋ ਅਤੇ ਫ਼ਸਲ ਦੀ ਨਿਯਮਿਤ ਨਿਗਰਾਨੀ ਕਰੋ।",
    },
  },

  onion_heat_stress: {
    hi: {
      title: "प्याज में गर्मी का तनाव",
      message: "उच्च तापमान प्याज की फसल को प्रभावित कर सकता है।",
      action: "मिट्टी में उचित नमी बनाए रखें और फसल में गर्मी के लक्षण देखें।",
    },
    pa: {
      title: "ਪਿਆਜ਼ ਵਿੱਚ ਗਰਮੀ ਦਾ ਤਣਾਅ",
      message: "ਉੱਚ ਤਾਪਮਾਨ ਪਿਆਜ਼ ਦੀ ਫ਼ਸਲ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰ ਸਕਦਾ ਹੈ।",
      action: "ਮਿੱਟੀ ਵਿੱਚ ਢੁਕਵੀਂ ਨਮੀ ਬਣਾਈ ਰੱਖੋ ਅਤੇ ਫ਼ਸਲ ਵਿੱਚ ਗਰਮੀ ਦੇ ਲੱਛਣ ਵੇਖੋ।",
    },
  },

  frost_protection: {
    hi: {
      title: "पाले से फसल की सुरक्षा",
      message: "तापमान में गिरावट से पाले का खतरा हो सकता है।",
      action: "संवेदनशील फसलों को पाले से बचाने के लिए उचित उपाय करें।",
    },
    pa: {
      title: "ਪਾਲੇ ਤੋਂ ਫ਼ਸਲ ਦੀ ਸੁਰੱਖਿਆ",
      message: "ਤਾਪਮਾਨ ਘਟਣ ਕਾਰਨ ਪਾਲੇ ਦਾ ਖਤਰਾ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਸੰਵੇਦਨਸ਼ੀਲ ਫ਼ਸਲਾਂ ਨੂੰ ਪਾਲੇ ਤੋਂ ਬਚਾਉਣ ਲਈ ਢੁਕਵੇਂ ਉਪਾਅ ਕਰੋ।",
    },
  },

  waterlogging_risk: {
    hi: {
      title: "खेत में जलभराव का खतरा",
      message: "अधिक वर्षा से खेत में पानी जमा हो सकता है।",
      action: "खेत में जल निकासी की उचित व्यवस्था करें।",
    },
    pa: {
      title: "ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਦਾ ਖਤਰਾ",
      message: "ਵੱਧ ਮੀਂਹ ਕਾਰਨ ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਇਕੱਠਾ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਦਾ ਢੁਕਵਾਂ ਪ੍ਰਬੰਧ ਕਰੋ।",
    },
  },

  banana_lodging_risk: {
    hi: {
      title: "केले की फसल गिरने का खतरा",
      message: "तेज हवा और वर्षा से केले के पौधे गिर सकते हैं।",
      action: "केले के पौधों को सहारा दें और खेत में जल निकासी बनाए रखें।",
    },
    pa: {
      title: "ਕੇਲੇ ਦੀ ਫ਼ਸਲ ਡਿੱਗਣ ਦਾ ਖਤਰਾ",
      message: "ਤੇਜ਼ ਹਵਾ ਅਤੇ ਮੀਂਹ ਕਾਰਨ ਕੇਲੇ ਦੇ ਪੌਦੇ ਡਿੱਗ ਸਕਦੇ ਹਨ।",
      action: "ਕੇਲੇ ਦੇ ਪੌਦਿਆਂ ਨੂੰ ਸਹਾਰਾ ਦਿਓ ਅਤੇ ਖੇਤ ਵਿੱਚ ਨਿਕਾਸੀ ਬਣਾਈ ਰੱਖੋ।",
    },
  },

  apple_waterlogging_risk: {
    hi: {
      title: "सेब के बाग में जलभराव का खतरा",
      message: "अधिक वर्षा से सेब के पेड़ों के आसपास पानी जमा हो सकता है।",
      action: "बाग में जल निकासी सुनिश्चित करें और जड़ों के आसपास पानी जमा न होने दें।",
    },
    pa: {
      title: "ਸੇਬ ਦੇ ਬਾਗ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਦਾ ਖਤਰਾ",
      message: "ਵੱਧ ਮੀਂਹ ਕਾਰਨ ਸੇਬ ਦੇ ਦਰੱਖਤਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਪਾਣੀ ਇਕੱਠਾ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਬਾਗ ਵਿੱਚ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਯਕੀਨੀ ਬਣਾਓ ਅਤੇ ਜੜ੍ਹਾਂ ਕੋਲ ਪਾਣੀ ਖੜ੍ਹਾ ਨਾ ਹੋਣ ਦਿਓ।",
    },
  },

  apple_wind_risk: {
    hi: {
      title: "सेब के बाग में तेज हवा का खतरा",
      message: "तेज हवा से पेड़ों और फलों को नुकसान हो सकता है।",
      action: "पेड़ों और सहारा देने वाली संरचनाओं की जांच करें।",
    },
    pa: {
      title: "ਸੇਬ ਦੇ ਬਾਗ ਵਿੱਚ ਤੇਜ਼ ਹਵਾ ਦਾ ਖਤਰਾ",
      message: "ਤੇਜ਼ ਹਵਾ ਨਾਲ ਦਰੱਖਤਾਂ ਅਤੇ ਫਲਾਂ ਨੂੰ ਨੁਕਸਾਨ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਦਰੱਖਤਾਂ ਅਤੇ ਸਹਾਰਾ ਦੇਣ ਵਾਲੇ ਢਾਂਚਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ।",
    },
  },

  apple_dry_spell: {
    hi: {
      title: "सेब के बाग में सूखे मौसम का जोखिम",
      message: "कम वर्षा और अधिक वाष्पोत्सर्जन की स्थिति बनी हुई है।",
      action: "मिट्टी की नमी जांचें और आवश्यकता के अनुसार सिंचाई करें।",
    },
    pa: {
      title: "ਸੇਬ ਦੇ ਬਾਗ ਵਿੱਚ ਖੁਸ਼ਕ ਮੌਸਮ ਦਾ ਖਤਰਾ",
      message: "ਘੱਟ ਮੀਂਹ ਅਤੇ ਵੱਧ ਵਾਸ਼ਪੀਕਰਨ ਦੀ ਸਥਿਤੀ ਬਣੀ ਹੋਈ ਹੈ।",
      action: "ਮਿੱਟੀ ਦੀ ਨਮੀ ਜਾਂਚੋ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਸਿੰਚਾਈ ਕਰੋ।",
    },
  },

  sugarcane_waterlogging_risk: {
    hi: {
      title: "गन्ने में जलभराव का खतरा",
      message: "अधिक वर्षा से गन्ने के खेत में पानी जमा हो सकता है।",
      action: "खेत में जल निकासी बनाए रखें और लंबे समय तक पानी जमा न होने दें।",
    },
    pa: {
      title: "ਗੰਨੇ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਦਾ ਖਤਰਾ",
      message: "ਵੱਧ ਮੀਂਹ ਕਾਰਨ ਗੰਨੇ ਦੇ ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਇਕੱਠਾ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਬਣਾਈ ਰੱਖੋ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਤੱਕ ਪਾਣੀ ਖੜ੍ਹਾ ਨਾ ਹੋਣ ਦਿਓ।",
    },
  },

  sugarcane_dry_spell: {
    hi: {
      title: "गन्ने में सूखे मौसम का जोखिम",
      message: "कम वर्षा और अधिक वाष्पोत्सर्जन की स्थिति बनी हुई है।",
      action: "मिट्टी की नमी जांचें और सिंचाई की आवश्यकता की समीक्षा करें।",
    },
    pa: {
      title: "ਗੰਨੇ ਵਿੱਚ ਖੁਸ਼ਕ ਮੌਸਮ ਦਾ ਖਤਰਾ",
      message: "ਘੱਟ ਮੀਂਹ ਅਤੇ ਵੱਧ ਵਾਸ਼ਪੀਕਰਨ ਦੀ ਸਥਿਤੀ ਬਣੀ ਹੋਈ ਹੈ।",
      action: "ਮਿੱਟੀ ਦੀ ਨਮੀ ਜਾਂਚੋ ਅਤੇ ਸਿੰਚਾਈ ਦੀ ਲੋੜ ਦੀ ਸਮੀਖਿਆ ਕਰੋ।",
    },
  },

  cashew_waterlogging_risk: {
    hi: {
      title: "काजू में जलभराव का खतरा",
      message: "भारी वर्षा से काजू के पेड़ों के आसपास पानी जमा हो सकता है।",
      action: "काजू के पेड़ों के आसपास जल निकासी बनाए रखें।",
    },
    pa: {
      title: "ਕਾਜੂ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਦਾ ਖਤਰਾ",
      message: "ਭਾਰੀ ਮੀਂਹ ਕਾਰਨ ਕਾਜੂ ਦੇ ਦਰੱਖਤਾਂ ਕੋਲ ਪਾਣੀ ਇਕੱਠਾ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਕਾਜੂ ਦੇ ਦਰੱਖਤਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਬਣਾਈ ਰੱਖੋ।",
    },
  },

  cashew_wind_risk: {
    hi: {
      title: "काजू की फसल में तेज हवा का खतरा",
      message: "तेज हवा से काजू के पौधों को नुकसान हो सकता है।",
      action: "छोटे पौधों और सहारा देने वाली संरचनाओं की जांच करें।",
    },
    pa: {
      title: "ਕਾਜੂ ਦੀ ਫ਼ਸਲ ਵਿੱਚ ਤੇਜ਼ ਹਵਾ ਦਾ ਖਤਰਾ",
      message: "ਤੇਜ਼ ਹਵਾ ਨਾਲ ਕਾਜੂ ਦੇ ਪੌਦਿਆਂ ਨੂੰ ਨੁਕਸਾਨ ਹੋ ਸਕਦਾ ਹੈ।",
      action: "ਛੋਟੇ ਪੌਦਿਆਂ ਅਤੇ ਸਹਾਰਾ ਦੇਣ ਵਾਲੇ ਢਾਂਚਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ।",
    },
  },

  irrigation_review: {
    hi: {
      title: "सिंचाई योजना की समीक्षा करें",
      message: "वर्षा की संभावना और अनुमानित वर्षा को ध्यान में रखें।",
      action: "सिंचाई से पहले खेत की नमी और वर्षा के समय की जांच करें। अनावश्यक सिंचाई से बचें।",
    },
    pa: {
      title: "ਸਿੰਚਾਈ ਯੋਜਨਾ ਦੀ ਸਮੀਖਿਆ ਕਰੋ",
      message: "ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਅਤੇ ਅਨੁਮਾਨਿਤ ਮੀਂਹ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖੋ।",
      action: "ਸਿੰਚਾਈ ਤੋਂ ਪਹਿਲਾਂ ਖੇਤ ਦੀ ਨਮੀ ਅਤੇ ਮੀਂਹ ਦੇ ਸਮੇਂ ਦੀ ਜਾਂਚ ਕਰੋ। ਬੇਲੋੜੀ ਸਿੰਚਾਈ ਤੋਂ ਬਚੋ।",
    },
  },
};

// Translate an advisory using its stable backend type
export function translateAdvisory(
  advisory: {
    type: string;
    title: string;
    message: string;
    recommended_action: string;
  },
  language: Language
): AdvisoryText {
  if (language === "en") {
    return {
      title: advisory.title,
      message: advisory.message,
      action: advisory.recommended_action,
    };
  }

  const translated = advisoryTranslations[advisory.type]?.[language];

  if (!translated) {
    return {
      title: advisory.title,
      message: advisory.message,
      action: advisory.recommended_action,
    };
  }

  // Preserve numerical forecast information from the backend message
  const numbers = advisory.message.match(
    /\d+(?:\.\d+)?\s*(?:mm|km\/h|°C|%|hours?|days?)/gi
  );

  return {
    ...translated,
    message: numbers?.length
      ? `${translated.message} (${numbers.join(", ")})`
      : translated.message,
  };
}
