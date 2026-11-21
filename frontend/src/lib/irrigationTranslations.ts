export type IrrigationLanguage = "en" | "hi" | "pa";

export const irrigationTranslations = {
  en: {
    smartIrrigation: "Smart Irrigation",
    pageTitle: "Irrigation Planner",
    pageDescription:
      "Simple, crop-specific irrigation guidance based on your farm, soil and upcoming rainfall.",
    cropNotSpecified: "Crop not specified",
    todayDecision: "Today's irrigation decision",
    criticalStage: "Critical irrigation stage",
    normalStage: "Normal irrigation stage",
    whyRecommendation: "Why this recommendation?",
    importantCropStage: "Important crop stage",
    firstIrrigation: "First irrigation",
    noIrrigationRecorded:
      "No irrigation has been recorded yet. Record your first irrigation after completing it to start your schedule.",
    stageAdvice: "Advice for this stage",
    nextIrrigation: "Next irrigation",
    basedOnConditions: "Based on your current farm conditions",
    today: "Today",
    alreadyIrrigatedToday: "Irrigation recorded today",
    noIrrigationNeeded: "No irrigation needed",
    checkAgainOn: "Check again on",
    lastIrrigation: "Last irrigation",
    notAvailable: "Not available",
    notRecorded: "Not recorded",
    weatherImpact: "Weather impact",
    weatherDescription: "How upcoming rainfall affects irrigation",
    weatherUnavailable:
      "Weather data is unavailable. Advice is based on crop stage and irrigation schedule.",
    rainExpected:
      "Rain is expected soon. Irrigation may be postponed.",
    rainfallAdjusted:
      "Rainfall has adjusted the schedule by approximately",
    days: "days",
    noRainAdjustment:
      "No significant rainfall adjustment is currently required.",
    soilQuestion: "How does your soil feel?",
    soilDescription:
      "Your observation can help adjust the recommendation.",
    tooDry: "Too dry",
    tooDryDescription: "Soil feels dry and lacks moisture.",
    normal: "Normal",
    normalDescription: "Soil moisture feels adequate.",
    tooWet: "Too wet",
    tooWetDescription: "Soil feels saturated or waterlogged.",
    updatingRecommendation: "Updating recommendation...",
    firstIrrigationQuestion: "Did you do your first irrigation?",
    irrigatedTodayQuestion: "Have you irrigated today?",
    recordIrrigation:
      "Record it to update your irrigation schedule and maintain your local history.",
    irrigatedToday: "I irrigated today",
    saving: "Saving...",
    irrigationHistory: "Irrigation history",
    historyDescription:
      "Your recorded irrigation activities on this device",
    irrigationRecorded: "Irrigation recorded",
    latest: "Latest",
    noHistory: "No irrigation activities have been recorded yet.",
    localHistoryNote:
      "This history is stored locally in this browser. It is not synchronized across devices.",
    farmInformation: "Farm information",
    crop: "Crop",
    growthStage: "Growth stage",
    soilType: "Soil type",
    disclaimerFallback:
      "This recommendation is based on available farm and weather information. Actual irrigation requirements may vary with field conditions.",
    preparing: "Preparing your irrigation recommendation...",
    noFarm: "No farm added",
    addFarm:
      "Add your farm details first to receive an irrigation recommendation.",
    unableToLoad: "Unable to load irrigation advice",
    unableToGenerate: "Unable to generate irrigation recommendation.",
    farmInformationRequired:
      "Make sure your farm has crop, soil type and location information.",
    unableToLoadFarm: "Unable to load farm information.",
    unableToLoadRecommendation:
      "Unable to load irrigation recommendation.",
    failedToRecord: "Failed to record irrigation.",
    historySaveFailed:
      "Irrigation was recorded, but local history could not be saved on this device.",
    showingLastAdvice: "Showing your last available advice.",
    decisionIrrigateToday: "Irrigate today",
    decisionWait: "Wait",
    decisionMoreInfo: "More information needed",
    firstIrrigationBody:
      "No irrigation has been recorded yet. Record your first irrigation after completing it to start your schedule.",
    rainfallDaysSuffix: "day(s).",
    weatherUnavailableShort:
      "Weather data is unavailable. Advice is based on crop stage and irrigation schedule.",
    farmDescription:
      "Make sure your farm has crop, soil type and location information.",
    recordedHistory: "Irrigation recorded",
    historyEmpty: "No irrigation activities have been recorded yet.",
    historyLatest: "Latest",
    soilTypeLabel: "Soil type",
    cropStagePrefix: "Important crop stage:",
    localHistoryDescription: "Your recorded irrigation activities",
    rainExpectedShort:
      "Rain is expected soon. Irrigation may be postponed.",
    noRainAdjustmentShort:
      "No significant rainfall adjustment is currently required.",
    recordedLastIrrigation: "Last irrigation:",
    farmCrop: "Crop",
    farmStage: "Growth stage",
  },

  hi: {
    smartIrrigation: "स्मार्ट सिंचाई",
    pageTitle: "सिंचाई योजनाकार",
    pageDescription:
      "आपकी फसल, मिट्टी और आगामी वर्षा के आधार पर सिंचाई संबंधी मार्गदर्शन।",
    cropNotSpecified: "फसल निर्दिष्ट नहीं है",
    todayDecision: "आज का सिंचाई निर्णय",
    criticalStage: "महत्वपूर्ण सिंचाई अवस्था",
    normalStage: "सामान्य सिंचाई अवस्था",
    whyRecommendation: "यह सुझाव क्यों दिया गया है?",
    importantCropStage: "फसल की महत्वपूर्ण अवस्था",
    firstIrrigation: "पहली सिंचाई",
    noIrrigationRecorded:
      "अभी तक कोई सिंचाई दर्ज नहीं की गई है। पहली सिंचाई पूरी करने के बाद उसे दर्ज करें ताकि सिंचाई का कार्यक्रम शुरू हो सके।",
    stageAdvice: "इस अवस्था के लिए सलाह",
    nextIrrigation: "अगली सिंचाई",
    basedOnConditions: "आपके खेत की वर्तमान परिस्थितियों के आधार पर",
    today: "आज",
    noIrrigationNeeded: "सिंचाई की आवश्यकता नहीं",
    checkAgainOn: "इस दिन दोबारा जाँचें",
    lastIrrigation: "पिछली सिंचाई",
    notAvailable: "उपलब्ध नहीं",
    notRecorded: "दर्ज नहीं है",
    weatherImpact: "मौसम का प्रभाव",
    weatherDescription: "आगामी वर्षा का सिंचाई पर प्रभाव",
    weatherUnavailable:
      "मौसम की जानकारी उपलब्ध नहीं है। सलाह फसल की अवस्था और सिंचाई कार्यक्रम पर आधारित है।",
    rainExpected:
      "जल्द वर्षा होने की संभावना है। सिंचाई को टाला जा सकता है।",
    rainfallAdjusted:
      "वर्षा के कारण सिंचाई कार्यक्रम में लगभग",
    days: "दिन का बदलाव हुआ है।",
    noRainAdjustment:
      "वर्तमान में वर्षा के कारण सिंचाई कार्यक्रम में किसी विशेष बदलाव की आवश्यकता नहीं है।",
    soilQuestion: "आपकी मिट्टी कैसी महसूस होती है?",
    soilDescription:
      "आपका निरीक्षण सिंचाई की सलाह को बेहतर बनाने में मदद कर सकता है।",
    tooDry: "बहुत सूखी",
    tooDryDescription: "मिट्टी सूखी है और उसमें नमी की कमी है।",
    normal: "सामान्य",
    normalDescription: "मिट्टी में पर्याप्त नमी महसूस होती है।",
    tooWet: "बहुत गीली",
    tooWetDescription:
      "मिट्टी में बहुत अधिक नमी है या पानी भरा हुआ है।",
    updatingRecommendation: "सलाह अपडेट की जा रही है...",
    firstIrrigationQuestion: "क्या आपने पहली सिंचाई कर ली है?",
    irrigatedTodayQuestion: "क्या आपने आज सिंचाई की है?",
    recordIrrigation:
      "सिंचाई कार्यक्रम अपडेट करने और इतिहास सुरक्षित रखने के लिए इसे दर्ज करें।",
    irrigatedToday: "आज सिंचाई कर दी",
    saving: "सहेजा जा रहा है...",
    irrigationHistory: "सिंचाई का इतिहास",
    historyDescription:
      "इस डिवाइस पर दर्ज की गई आपकी सिंचाई गतिविधियाँ",
    irrigationRecorded: "सिंचाई दर्ज की गई",
    latest: "नवीनतम",
    noHistory: "अभी तक कोई सिंचाई गतिविधि दर्ज नहीं की गई है।",
    localHistoryNote:
      "यह इतिहास इसी ब्राउज़र में सुरक्षित है। यह अन्य डिवाइसों के साथ साझा नहीं होता है।",
    farmInformation: "खेत की जानकारी",
    crop: "फसल",
    growthStage: "फसल की अवस्था",
    soilType: "मिट्टी का प्रकार",
    disclaimerFallback:
      "यह सलाह उपलब्ध खेत और मौसम संबंधी जानकारी पर आधारित है। वास्तविक सिंचाई की आवश्यकता खेत की परिस्थितियों के अनुसार अलग हो सकती है।",
    preparing: "सिंचाई संबंधी सलाह तैयार की जा रही है...",
    noFarm: "कोई खेत नहीं जोड़ा गया",
    addFarm:
      "सिंचाई संबंधी सलाह प्राप्त करने के लिए पहले अपने खेत की जानकारी जोड़ें।",
    unableToLoad: "सिंचाई संबंधी सलाह लोड नहीं हो सकी",
    unableToGenerate: "सिंचाई संबंधी सुझाव तैयार नहीं किया जा सका।",
    farmInformationRequired:
      "सुनिश्चित करें कि आपके खेत में फसल, मिट्टी के प्रकार और स्थान की जानकारी उपलब्ध है।",
    unableToLoadFarm: "खेत की जानकारी लोड नहीं हो सकी।",
    unableToLoadRecommendation:
      "सिंचाई संबंधी सुझाव लोड नहीं हो सका।",
    failedToRecord: "सिंचाई दर्ज नहीं की जा सकी।",
    alreadyIrrigatedToday: "आज की सिंचाई दर्ज हो चुकी है",
    historySaveFailed:
      "सिंचाई दर्ज हो गई, लेकिन इस डिवाइस पर उसका इतिहास सुरक्षित नहीं हो सका।",
    showingLastAdvice: "आपको पिछली उपलब्ध सलाह दिखाई जा रही है।",
    decisionIrrigateToday: "आज सिंचाई करें",
    decisionWait: "प्रतीक्षा करें",
    decisionMoreInfo: "अधिक जानकारी आवश्यक है",
    firstIrrigationBody:
      "अभी तक कोई सिंचाई दर्ज नहीं की गई है। सिंचाई कार्यक्रम शुरू करने के लिए पहली सिंचाई पूरी करने के बाद उसे दर्ज करें।",
    rainfallDaysSuffix: "दिन।",
    weatherUnavailableShort:
      "मौसम की जानकारी उपलब्ध नहीं है। सलाह फसल की अवस्था और सिंचाई कार्यक्रम पर आधारित है।",
    farmDescription:
      "सुनिश्चित करें कि आपके खेत में फसल, मिट्टी के प्रकार और स्थान की जानकारी उपलब्ध है।",
    recordedHistory: "सिंचाई दर्ज की गई",
    historyEmpty: "अभी तक कोई सिंचाई गतिविधि दर्ज नहीं की गई है।",
    historyLatest: "नवीनतम",
    soilTypeLabel: "मिट्टी का प्रकार",
    cropStagePrefix: "फसल की महत्वपूर्ण अवस्था:",
    localHistoryDescription: "आपकी दर्ज की गई सिंचाई गतिविधियाँ",
    rainExpectedShort:
      "जल्द वर्षा होने की संभावना है। सिंचाई को टाला जा सकता है।",
    noRainAdjustmentShort:
      "वर्तमान में वर्षा के कारण सिंचाई कार्यक्रम में किसी विशेष बदलाव की आवश्यकता नहीं है।",
    recordedLastIrrigation: "पिछली सिंचाई:",
    farmCrop: "फसल",
    farmStage: "फसल की अवस्था",
  },

  pa: {
    smartIrrigation: "ਸਮਾਰਟ ਸਿੰਚਾਈ",
    pageTitle: "ਸਿੰਚਾਈ ਯੋਜਨਾਕਾਰ",
    pageDescription:
      "ਤੁਹਾਡੀ ਫ਼ਸਲ, ਮਿੱਟੀ ਅਤੇ ਆਉਣ ਵਾਲੀ ਬਾਰਿਸ਼ ਦੇ ਆਧਾਰ 'ਤੇ ਸਿੰਚਾਈ ਸੰਬੰਧੀ ਸਲਾਹ।",
    cropNotSpecified: "ਫ਼ਸਲ ਨਹੀਂ ਦੱਸੀ ਗਈ",
    todayDecision: "ਅੱਜ ਦਾ ਸਿੰਚਾਈ ਫ਼ੈਸਲਾ",
    criticalStage: "ਸਿੰਚਾਈ ਦੀ ਮਹੱਤਵਪੂਰਨ ਅਵਸਥਾ",
    normalStage: "ਆਮ ਸਿੰਚਾਈ ਅਵਸਥਾ",
    whyRecommendation: "ਇਹ ਸਲਾਹ ਕਿਉਂ ਦਿੱਤੀ ਗਈ ਹੈ?",
    importantCropStage: "ਫ਼ਸਲ ਦੀ ਮਹੱਤਵਪੂਰਨ ਅਵਸਥਾ",
    firstIrrigation: "ਪਹਿਲੀ ਸਿੰਚਾਈ",
    noIrrigationRecorded:
      "ਹਾਲੇ ਤੱਕ ਕੋਈ ਸਿੰਚਾਈ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਗਈ। ਸਿੰਚਾਈ ਦਾ ਸਮਾਂ-ਸਾਰਣੀ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਪਹਿਲੀ ਸਿੰਚਾਈ ਤੋਂ ਬਾਅਦ ਇਸਨੂੰ ਦਰਜ ਕਰੋ।",
    stageAdvice: "ਇਸ ਅਵਸਥਾ ਲਈ ਸਲਾਹ",
    alreadyIrrigatedToday: "ਅੱਜ ਦੀ ਸਿੰਚਾਈ ਦਰਜ ਹੋ ਚੁੱਕੀ ਹੈ",
    nextIrrigation: "ਅਗਲੀ ਸਿੰਚਾਈ",
    basedOnConditions: "ਤੁਹਾਡੇ ਖੇਤ ਦੀਆਂ ਮੌਜੂਦਾ ਹਾਲਤਾਂ ਦੇ ਆਧਾਰ 'ਤੇ",
    today: "ਅੱਜ",
    noIrrigationNeeded: "ਸਿੰਚਾਈ ਦੀ ਲੋੜ ਨਹੀਂ",
    checkAgainOn: "ਇਸ ਦਿਨ ਦੁਬਾਰਾ ਜਾਂਚ ਕਰੋ",
    lastIrrigation: "ਪਿਛਲੀ ਸਿੰਚਾਈ",
    notAvailable: "ਉਪਲਬਧ ਨਹੀਂ",
    notRecorded: "ਦਰਜ ਨਹੀਂ",
    weatherImpact: "ਮੌਸਮ ਦਾ ਅਸਰ",
    weatherDescription: "ਆਉਣ ਵਾਲੀ ਬਾਰਿਸ਼ ਦਾ ਸਿੰਚਾਈ 'ਤੇ ਅਸਰ",
    weatherUnavailable:
      "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਸਲਾਹ ਫ਼ਸਲ ਦੀ ਅਵਸਥਾ ਅਤੇ ਸਿੰਚਾਈ ਦੇ ਸਮਾਂ-ਸਾਰਣੀ 'ਤੇ ਆਧਾਰਿਤ ਹੈ।",
    rainExpected:
      "ਜਲਦੀ ਬਾਰਿਸ਼ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ। ਸਿੰਚਾਈ ਨੂੰ ਮੁਲਤਵੀ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
    rainfallAdjusted:
      "ਬਾਰਿਸ਼ ਕਾਰਨ ਸਿੰਚਾਈ ਦੇ ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਲਗਭਗ",
    days: "ਦਿਨਾਂ ਦਾ ਬਦਲਾਅ ਹੋਇਆ ਹੈ।",
    noRainAdjustment:
      "ਇਸ ਸਮੇਂ ਬਾਰਿਸ਼ ਕਾਰਨ ਸਿੰਚਾਈ ਦੇ ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਕਿਸੇ ਖ਼ਾਸ ਬਦਲਾਅ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।",
    soilQuestion: "ਤੁਹਾਡੀ ਮਿੱਟੀ ਕਿਹੋ ਜਿਹੀ ਮਹਿਸੂਸ ਹੁੰਦੀ ਹੈ?",
    soilDescription:
      "ਤੁਹਾਡਾ ਨਿਰੀਖਣ ਸਿੰਚਾਈ ਦੀ ਸਲਾਹ ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ।",
    tooDry: "ਬਹੁਤ ਸੁੱਕੀ",
    tooDryDescription: "ਮਿੱਟੀ ਸੁੱਕੀ ਹੈ ਅਤੇ ਨਮੀ ਦੀ ਘਾਟ ਹੈ।",
    normal: "ਆਮ",
    normalDescription: "ਮਿੱਟੀ ਵਿੱਚ ਢੁੱਕਵੀਂ ਨਮੀ ਮਹਿਸੂਸ ਹੁੰਦੀ ਹੈ।",
    tooWet: "ਬਹੁਤ ਗਿੱਲੀ",
    tooWetDescription:
      "ਮਿੱਟੀ ਵਿੱਚ ਬਹੁਤ ਜ਼ਿਆਦਾ ਨਮੀ ਹੈ ਜਾਂ ਪਾਣੀ ਖੜ੍ਹਾ ਹੈ।",
    updatingRecommendation: "ਸਲਾਹ ਅੱਪਡੇਟ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...",
    firstIrrigationQuestion: "ਕੀ ਤੁਸੀਂ ਪਹਿਲੀ ਸਿੰਚਾਈ ਕਰ ਲਈ ਹੈ?",
    irrigatedTodayQuestion: "ਕੀ ਤੁਸੀਂ ਅੱਜ ਸਿੰਚਾਈ ਕੀਤੀ ਹੈ?",
    recordIrrigation:
      "ਸਿੰਚਾਈ ਦਾ ਸਮਾਂ-ਸਾਰਣੀ ਅੱਪਡੇਟ ਕਰਨ ਅਤੇ ਇਤਿਹਾਸ ਸੰਭਾਲਣ ਲਈ ਇਸਨੂੰ ਦਰਜ ਕਰੋ।",
    irrigatedToday: "ਅੱਜ ਸਿੰਚਾਈ ਕਰ ਦਿੱਤੀ",
    saving: "ਸੰਭਾਲਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
    irrigationHistory: "ਸਿੰਚਾਈ ਦਾ ਇਤਿਹਾਸ",
    historyDescription:
      "ਇਸ ਡਿਵਾਈਸ 'ਤੇ ਦਰਜ ਕੀਤੀਆਂ ਤੁਹਾਡੀਆਂ ਸਿੰਚਾਈ ਗਤੀਵਿਧੀਆਂ",
    irrigationRecorded: "ਸਿੰਚਾਈ ਦਰਜ ਕੀਤੀ ਗਈ",
    latest: "ਸਭ ਤੋਂ ਨਵੀਂ",
    noHistory: "ਹਾਲੇ ਤੱਕ ਕੋਈ ਸਿੰਚਾਈ ਗਤੀਵਿਧੀ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
    localHistoryNote:
      "ਇਹ ਇਤਿਹਾਸ ਇਸੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ। ਇਹ ਹੋਰ ਡਿਵਾਈਸਾਂ ਨਾਲ ਸਾਂਝਾ ਨਹੀਂ ਹੁੰਦਾ।",
    farmInformation: "ਖੇਤ ਦੀ ਜਾਣਕਾਰੀ",
    crop: "ਫ਼ਸਲ",
    growthStage: "ਫ਼ਸਲ ਦੀ ਅਵਸਥਾ",
    soilType: "ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
    disclaimerFallback:
      "ਇਹ ਸਲਾਹ ਉਪਲਬਧ ਖੇਤ ਅਤੇ ਮੌਸਮ ਸੰਬੰਧੀ ਜਾਣਕਾਰੀ 'ਤੇ ਆਧਾਰਿਤ ਹੈ। ਅਸਲ ਸਿੰਚਾਈ ਦੀ ਲੋੜ ਖੇਤ ਦੀਆਂ ਹਾਲਤਾਂ ਅਨੁਸਾਰ ਵੱਖਰੀ ਹੋ ਸਕਦੀ ਹੈ।",
    preparing: "ਸਿੰਚਾਈ ਸੰਬੰਧੀ ਸਲਾਹ ਤਿਆਰ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...",
    noFarm: "ਕੋਈ ਖੇਤ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ",
    addFarm:
      "ਸਿੰਚਾਈ ਸੰਬੰਧੀ ਸਲਾਹ ਲੈਣ ਲਈ ਪਹਿਲਾਂ ਆਪਣੇ ਖੇਤ ਦੀ ਜਾਣਕਾਰੀ ਜੋੜੋ।",
    unableToLoad: "ਸਿੰਚਾਈ ਸੰਬੰਧੀ ਸਲਾਹ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ",
    unableToGenerate: "ਸਿੰਚਾਈ ਸੰਬੰਧੀ ਸਲਾਹ ਤਿਆਰ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ।",
    farmInformationRequired:
      "ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੇ ਖੇਤ ਵਿੱਚ ਫ਼ਸਲ, ਮਿੱਟੀ ਦੀ ਕਿਸਮ ਅਤੇ ਸਥਾਨ ਦੀ ਜਾਣਕਾਰੀ ਮੌਜੂਦ ਹੈ।",
    unableToLoadFarm: "ਖੇਤ ਦੀ ਜਾਣਕਾਰੀ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ।",
    unableToLoadRecommendation:
      "ਸਿੰਚਾਈ ਸੰਬੰਧੀ ਸਲਾਹ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ।",
    failedToRecord: "ਸਿੰਚਾਈ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ।",
    historySaveFailed:
      "ਸਿੰਚਾਈ ਦਰਜ ਹੋ ਗਈ, ਪਰ ਇਸ ਡਿਵਾਈਸ 'ਤੇ ਇਸਦਾ ਇਤਿਹਾਸ ਸੰਭਾਲਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ।",
    showingLastAdvice: "ਤੁਹਾਨੂੰ ਪਿਛਲੀ ਉਪਲਬਧ ਸਲਾਹ ਦਿਖਾਈ ਜਾ ਰਹੀ ਹੈ।",
    decisionIrrigateToday: "ਅੱਜ ਸਿੰਚਾਈ ਕਰੋ",
    decisionWait: "ਉਡੀਕ ਕਰੋ",
    decisionMoreInfo: "ਹੋਰ ਜਾਣਕਾਰੀ ਦੀ ਲੋੜ ਹੈ",
    firstIrrigationBody:
      "ਹਾਲੇ ਤੱਕ ਕੋਈ ਸਿੰਚਾਈ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਗਈ। ਸਿੰਚਾਈ ਦਾ ਸਮਾਂ-ਸਾਰਣੀ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਪਹਿਲੀ ਸਿੰਚਾਈ ਤੋਂ ਬਾਅਦ ਇਸਨੂੰ ਦਰਜ ਕਰੋ।",
    rainfallDaysSuffix: "ਦਿਨ।",
    weatherUnavailableShort:
      "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਸਲਾਹ ਫ਼ਸਲ ਦੀ ਅਵਸਥਾ ਅਤੇ ਸਿੰਚਾਈ ਦੇ ਸਮਾਂ-ਸਾਰਣੀ 'ਤੇ ਆਧਾਰਿਤ ਹੈ।",
    farmDescription:
      "ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੇ ਖੇਤ ਵਿੱਚ ਫ਼ਸਲ, ਮਿੱਟੀ ਦੀ ਕਿਸਮ ਅਤੇ ਸਥਾਨ ਦੀ ਜਾਣਕਾਰੀ ਮੌਜੂਦ ਹੈ।",
    recordedHistory: "ਸਿੰਚਾਈ ਦਰਜ ਕੀਤੀ ਗਈ",
    historyEmpty: "ਹਾਲੇ ਤੱਕ ਕੋਈ ਸਿੰਚਾਈ ਗਤੀਵਿਧੀ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
    historyLatest: "ਸਭ ਤੋਂ ਨਵੀਂ",
    soilTypeLabel: "ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
    cropStagePrefix: "ਫ਼ਸਲ ਦੀ ਮਹੱਤਵਪੂਰਨ ਅਵਸਥਾ:",
    localHistoryDescription: "ਤੁਹਾਡੀਆਂ ਦਰਜ ਕੀਤੀਆਂ ਸਿੰਚਾਈ ਗਤੀਵਿਧੀਆਂ",
    rainExpectedShort:
      "ਜਲਦੀ ਬਾਰਿਸ਼ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ। ਸਿੰਚਾਈ ਨੂੰ ਮੁਲਤਵੀ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
    noRainAdjustmentShort:
      "ਇਸ ਸਮੇਂ ਬਾਰਿਸ਼ ਕਾਰਨ ਸਿੰਚਾਈ ਦੇ ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਕਿਸੇ ਖ਼ਾਸ ਬਦਲਾਅ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।",
    recordedLastIrrigation: "ਪਿਛਲੀ ਸਿੰਚਾਈ:",
    farmCrop: "ਫ਼ਸਲ",
    farmStage: "ਫ਼ਸਲ ਦੀ ਅਵਸਥਾ",
  },
} as const;

export type IrrigationTranslationKey =
  keyof typeof irrigationTranslations.en;

export function translateIrrigation(
  key: IrrigationTranslationKey,
  language: IrrigationLanguage
): string {
  return (
    irrigationTranslations[language]?.[key] ??
    irrigationTranslations.en[key]
  );
}

type BackendLanguage = IrrigationLanguage;

const backendExact: Record<
  string,
  Record<BackendLanguage, string>
> = {
  "Critical irrigation stage.": {
    en: "Critical irrigation stage.",
    hi: "सिंचाई की महत्वपूर्ण अवस्था।",
    pa: "ਸਿੰਚਾਈ ਦੀ ਮਹੱਤਵਪੂਰਨ ਅਵਸਥਾ।",
  },
  "Normal irrigation stage.": {
    en: "Normal irrigation stage.",
    hi: "सामान्य सिंचाई अवस्था।",
    pa: "ਆਮ ਸਿੰਚਾਈ ਅਵਸਥਾ।",
  },
  "Prototype irrigation decision support. Recommendations combine crop-specific rules, soil information and weather forecasts. Follow local agricultural advisories and actual field conditions.": {
      en: "Prototype irrigation decision support. Recommendations combine crop-specific rules, soil information and weather forecasts. Follow local agricultural advisories and actual field conditions.",
      hi: "यह सिंचाई निर्णय सहायता प्रणाली का प्रारंभिक संस्करण है। सुझाव फसल-विशिष्ट नियमों, मिट्टी की जानकारी और मौसम के पूर्वानुमान पर आधारित हैं। स्थानीय कृषि सलाह और खेत की वास्तविक परिस्थितियों का पालन करें।",
      pa: "ਇਹ ਸਿੰਚਾਈ ਫ਼ੈਸਲਾ ਸਹਾਇਤਾ ਪ੍ਰਣਾਲੀ ਦਾ ਸ਼ੁਰੂਆਤੀ ਸੰਸਕਰਣ ਹੈ। ਸਿਫ਼ਾਰਸ਼ਾਂ ਫ਼ਸਲ-ਵਿਸ਼ੇਸ਼ ਨਿਯਮਾਂ, ਮਿੱਟੀ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਮੌਸਮ ਦੀ ਭਵਿੱਖਬਾਣੀ 'ਤੇ ਆਧਾਰਿਤ ਹਨ। ਸਥਾਨਕ ਖੇਤੀਬਾੜੀ ਸਲਾਹ ਅਤੇ ਖੇਤ ਦੀਆਂ ਅਸਲ ਹਾਲਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।",
    },
  "No irrigation has been recorded yet.": {
    en: "No irrigation has been recorded yet.",
    hi: "अभी तक कोई सिंचाई दर्ज नहीं की गई है।",
    pa: "ਹਾਲੇ ਤੱਕ ਕੋਈ ਸਿੰਚਾਈ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
  },
  "The field is reported as too wet. Do not irrigate until excess water has drained.": {
    en: "The field is reported as too wet. Do not irrigate until excess water has drained.",
    hi: "खेत की मिट्टी में बहुत अधिक नमी है। अतिरिक्त पानी निकलने तक सिंचाई न करें।",
    pa: "ਖੇਤ ਦੀ ਮਿੱਟੀ ਵਿੱਚ ਬਹੁਤ ਜ਼ਿਆਦਾ ਨਮੀ ਹੈ। ਵਾਧੂ ਪਾਣੀ ਨਿਕਲਣ ਤੱਕ ਸਿੰਚਾਈ ਨਾ ਕਰੋ।",
  },
  "The field is reported as too dry. Irrigation is recommended today regardless of the normal schedule.": {
    en: "The field is reported as too dry. Irrigation is recommended today regardless of the normal schedule.",
    hi: "खेत की मिट्टी बहुत सूखी है। सामान्य कार्यक्रम की परवाह किए बिना आज सिंचाई करने की सलाह दी जाती है।",
    pa: "ਖੇਤ ਦੀ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਹੈ। ਆਮ ਸਮਾਂ-ਸਾਰਣੀ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ ਅੱਜ ਸਿੰਚਾਈ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।",
  },
  "The field is reported as too dry. Irrigation is recommended today.": {
    en: "The field is reported as too dry. Irrigation is recommended today.",
    hi: "खेत की मिट्टी बहुत सूखी है। आज सिंचाई करने की सलाह दी जाती है।",
    pa: "ਖੇਤ ਦੀ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਹੈ। ਅੱਜ ਸਿੰਚਾਈ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।",
  },
  "The field is reported as too dry but irrigation was just given or heavy rain is forecast. Check again tomorrow.": {
    en: "The field is reported as too dry but irrigation was just given or heavy rain is forecast. Check again tomorrow.",
    hi: "खेत की मिट्टी सूखी है, लेकिन अभी सिंचाई की गई है या भारी बारिश का पूर्वानुमान है। कल फिर जाँच करें।",
    pa: "ਖੇਤ ਦੀ ਮਿੱਟੀ ਸੁੱਕੀ ਹੈ, ਪਰ ਹੁਣੇ ਸਿੰਚਾਈ ਕੀਤੀ ਗਈ ਹੈ ਜਾਂ ਭਾਰੀ ਮੀਂਹ ਦੀ ਭਵਿੱਖਬਾਣੀ ਹੈ। ਕੱਲ੍ਹ ਦੁਬਾਰਾ ਜਾਂਚ ਕਰੋ।",
  },
  "Do not irrigate until excess water has drained.": {
    en: "Do not irrigate until excess water has drained.",
    hi: "अतिरिक्त पानी निकलने तक सिंचाई न करें।",
    pa: "ਵਾਧੂ ਪਾਣੀ ਨਿਕਲਣ ਤੱਕ ਸਿੰਚਾਈ ਨਾ ਕਰੋ।",
  },
  "Irrigation is not recommended now.": {
    en: "Irrigation is not recommended now.",
    hi: "अभी सिंचाई करने की सलाह नहीं दी जाती है।",
    pa: "ਇਸ ਸਮੇਂ ਸਿੰਚਾਈ ਕਰਨ ਦੀ ਸਲਾਹ ਨਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ।",
  },
  "No fixed irrigation schedule applies to this stage/season. Irrigate only if the field is clearly dry.": {
    en: "No fixed irrigation schedule applies to this stage/season. Irrigate only if the field is clearly dry.",
    hi: "इस अवस्था या मौसम के लिए कोई निश्चित सिंचाई कार्यक्रम लागू नहीं होता। केवल तभी सिंचाई करें जब खेत स्पष्ट रूप से सूखा हो।",
    pa: "ਇਸ ਅਵਸਥਾ ਜਾਂ ਮੌਸਮ ਲਈ ਕੋਈ ਨਿਸ਼ਚਿਤ ਸਿੰਚਾਈ ਸਮਾਂ-ਸਾਰਣੀ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦੀ। ਸਿਰਫ਼ ਉਦੋਂ ਸਿੰਚਾਈ ਕਰੋ ਜਦੋਂ ਖੇਤ ਸਪੱਸ਼ਟ ਤੌਰ 'ਤੇ ਸੁੱਕਾ ਹੋਵੇ।",
  },
  "Irrigation advice needs the crop stage or the sowing date. Please enter one of them.": {
    en: "Irrigation advice needs the crop stage or the sowing date. Please enter one of them.",
    hi: "सिंचाई की सलाह के लिए फसल की अवस्था या बुवाई की तारीख आवश्यक है। कृपया इनमें से एक दर्ज करें।",
    pa: "ਸਿੰਚਾਈ ਦੀ ਸਲਾਹ ਲਈ ਫ਼ਸਲ ਦੀ ਅਵਸਥਾ ਜਾਂ ਬਿਜਾਈ ਦੀ ਤਾਰੀਖ ਲੋੜੀਂਦੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇਹਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਦਰਜ ਕਰੋ।",
  },
  "The recorded irrigation date is in the future and was ignored.": {
    en: "The recorded irrigation date is in the future and was ignored.",
    hi: "दर्ज की गई सिंचाई की तारीख भविष्य में है, इसलिए इसे अनदेखा किया गया।",
    pa: "ਦਰਜ ਕੀਤੀ ਸਿੰਚਾਈ ਦੀ ਤਾਰੀਖ ਭਵਿੱਖ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਇਸਨੂੰ ਅਣਡਿੱਠਾ ਕੀਤਾ ਗਿਆ।",
  },
  "The sowing date is in the future. Please correct it.": {
    en: "The sowing date is in the future. Please correct it.",
    hi: "बुवाई की तारीख भविष्य में है। कृपया इसे सही करें।",
    pa: "ਬਿਜਾਈ ਦੀ ਤਾਰੀਖ ਭਵਿੱਖ ਵਿੱਚ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇਸਨੂੰ ਠੀਕ ਕਰੋ।",
  },
  "Strong winds are forecast. Irrigate in calm hours or after the wind drops to avoid lodging.": {
    en: "Strong winds are forecast. Irrigate in calm hours or after the wind drops to avoid lodging.",
    hi: "तेज़ हवाओं का पूर्वानुमान है। फसल गिरने से बचाने के लिए शांत मौसम में या हवा कम होने के बाद सिंचाई करें।",
    pa: "ਤੇਜ਼ ਹਵਾਵਾਂ ਦੀ ਭਵਿੱਖਬਾਣੀ ਹੈ। ਫ਼ਸਲ ਡਿੱਗਣ ਤੋਂ ਬਚਾਉਣ ਲਈ ਸ਼ਾਂਤ ਮੌਸਮ ਵਿੱਚ ਜਾਂ ਹਵਾ ਘਟਣ ਤੋਂ ਬਾਅਦ ਸਿੰਚਾਈ ਕਰੋ।",
  },
  "This is a critical stage. Do not postpone irrigation.": {
    en: "This is a critical stage. Do not postpone irrigation.",
    hi: "यह फसल की महत्वपूर्ण अवस्था है। सिंचाई में देरी न करें।",
    pa: "ਇਹ ਫ਼ਸਲ ਦੀ ਮਹੱਤਵਪੂਰਨ ਅਵਸਥਾ ਹੈ। ਸਿੰਚਾਈ ਵਿੱਚ ਦੇਰੀ ਨਾ ਕਰੋ।",
  },
  "Check the field after the rain.": {
    en: "Check the field after the rain.",
    hi: "बारिश के बाद खेत की जाँच करें।",
    pa: "ਮੀਂਹ ਤੋਂ ਬਾਅਦ ਖੇਤ ਦੀ ਜਾਂਚ ਕਰੋ।",
  },
};

const adviceTranslations: Record<
  string,
  Record<BackendLanguage, string>
> = {
  "Ensure good seedbed moisture for germination.": {
    en: "Ensure good seedbed moisture for germination.",
    hi: "अंकुरण के लिए बीज-बिस्तर में पर्याप्त नमी बनाए रखें।",
    pa: "ਬੀਜਾਂ ਦੇ ਅੰਕੁਰਣ ਲਈ ਬੀਜ-ਬਿਸਤਰੇ ਵਿੱਚ ਢੁੱਕਵੀਂ ਨਮੀ ਯਕੀਨੀ ਬਣਾਓ।",
  },
  "CRI is the most critical wheat stage. Do not skip this irrigation.": {
      en: "CRI is the most critical wheat stage. Do not skip this irrigation.",
      hi: "मुकुट जड़ निकलने की अवस्था गेहूँ की सबसे महत्वपूर्ण अवस्था है। इस सिंचाई को न छोड़ें।",
      pa: "ਤਾਜ ਜੜ੍ਹ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ ਕਣਕ ਲਈ ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ ਹੈ। ਇਹ ਸਿੰਚਾਈ ਨਾ ਛੱਡੋ।",
    },
    
  "Keep moisture adequate to support tiller formation.": {
    en: "Keep moisture adequate to support tiller formation.",
    hi: "कल्ले बनने के लिए पर्याप्त नमी बनाए रखें।",
    pa: "ਫੁਟਾਰੇ ਲਈ ਢੁੱਕਵੀਂ ਨਮੀ ਬਣਾਈ ਰੱਖੋ।",
  },
  "Maintain moisture; avoid water stress during stem elongation.": {
    en: "Maintain moisture; avoid water stress during stem elongation.",
    hi: "तने की लंबाई बढ़ने के दौरान नमी बनाए रखें और पानी की कमी न होने दें।",
    pa: "ਤਣੇ ਦੇ ਵਧਣ ਸਮੇਂ ਨਮੀ ਬਣਾਈ ਰੱਖੋ ਅਤੇ ਪਾਣੀ ਦੀ ਘਾਟ ਤੋਂ ਬਚੋ।",
  },
  "Avoid water stress at flowering. Irrigate lightly and avoid windy days to reduce lodging risk.": {
    en: "Avoid water stress at flowering. Irrigate lightly and avoid windy days to reduce lodging risk.",
    hi: "फूल आने पर पानी की कमी न होने दें। हल्की सिंचाई करें और फसल गिरने के जोखिम को कम करने के लिए तेज़ हवा वाले दिनों से बचें।",
    pa: "ਫੁੱਲ ਆਉਣ ਸਮੇਂ ਪਾਣੀ ਦੀ ਘਾਟ ਨਾ ਹੋਣ ਦਿਓ। ਹਲਕੀ ਸਿੰਚਾਈ ਕਰੋ ਅਤੇ ਫ਼ਸਲ ਡਿੱਗਣ ਦੇ ਖ਼ਤਰੇ ਨੂੰ ਘਟਾਉਣ ਲਈ ਤੇਜ਼ ਹਵਾ ਵਾਲੇ ਦਿਨਾਂ ਤੋਂ ਬਚੋ।",
  },
  "Last irrigations matter for grain weight. Irrigate lightly, avoid windy days (lodging risk).": {
    en: "Last irrigations matter for grain weight. Irrigate lightly, avoid windy days (lodging risk).",
    hi: "अंतिम सिंचाई दाने के वजन के लिए महत्वपूर्ण है। हल्की सिंचाई करें और फसल गिरने के जोखिम के कारण तेज़ हवा वाले दिनों से बचें।",
    pa: "ਆਖ਼ਰੀ ਸਿੰਚਾਈ ਦਾਣੇ ਦੇ ਭਾਰ ਲਈ ਮਹੱਤਵਪੂਰਨ ਹੈ। ਹਲਕੀ ਸਿੰਚਾਈ ਕਰੋ ਅਤੇ ਫ਼ਸਲ ਡਿੱਗਣ ਦੇ ਖ਼ਤਰੇ ਕਾਰਨ ਤੇਜ਼ ਹਵਾ ਵਾਲੇ ਦਿਨਾਂ ਤੋਂ ਬਚੋ।",
  },
  "Stop irrigation 10-15 days before harvest.": {
    en: "Stop irrigation 10-15 days before harvest.",
    hi: "कटाई से 10–15 दिन पहले सिंचाई बंद कर दें।",
    pa: "ਵਾਢੀ ਤੋਂ 10–15 ਦਿਨ ਪਹਿਲਾਂ ਸਿੰਚਾਈ ਬੰਦ ਕਰ ਦਿਓ।",
  },
  "Drain the field and stop irrigation 10-15 days before harvest.": {
    en: "Drain the field and stop irrigation 10-15 days before harvest.",
    hi: "खेत से पानी निकाल दें और कटाई से 10–15 दिन पहले सिंचाई बंद कर दें।",
    pa: "ਖੇਤ ਵਿੱਚੋਂ ਪਾਣੀ ਕੱਢ ਦਿਓ ਅਤੇ ਵਾਢੀ ਤੋਂ 10–15 ਦਿਨ ਪਹਿਲਾਂ ਸਿੰਚਾਈ ਬੰਦ ਕਰ ਦਿਓ।",
  },
  "Light irrigation only if the seedbed is dry.": {
    en: "Light irrigation only if the seedbed is dry.",
    hi: "केवल बीज-बिस्तर सूखा होने पर हल्की सिंचाई करें।",
    pa: "ਸਿਰਫ਼ ਬੀਜ-ਬਿਸਤਰਾ ਸੁੱਕਾ ਹੋਣ 'ਤੇ ਹਲਕੀ ਸਿੰਚਾਈ ਕਰੋ।",
  },
  "Irrigate at knee-high stage if rainfall has been poor.": {
    en: "Irrigate at knee-high stage if rainfall has been poor.",
    hi: "यदि वर्षा कम हुई हो तो मक्का के घुटने तक बढ़ने की अवस्था में सिंचाई करें।",
    pa: "ਜੇ ਮੀਂਹ ਘੱਟ ਪਿਆ ਹੋਵੇ ਤਾਂ ਮੱਕੀ ਦੇ ਗੋਡੇ ਜਿੰਨਾ ਉੱਚਾ ਹੋਣ ਦੀ ਅਵਸਥਾ 'ਤੇ ਸਿੰਚਾਈ ਕਰੋ।",
  },
  "Moisture stress now cuts yield. Do not delay irrigation.": {
    en: "Moisture stress now cuts yield. Do not delay irrigation.",
    hi: "इस समय नमी की कमी से उपज घट सकती है। सिंचाई में देरी न करें।",
    pa: "ਇਸ ਸਮੇਂ ਨਮੀ ਦੀ ਘਾਟ ਨਾਲ ਪੈਦਾਵਾਰ ਘਟ ਸਕਦੀ ਹੈ। ਸਿੰਚਾਈ ਵਿੱਚ ਦੇਰੀ ਨਾ ਕਰੋ।",
  },
  "Critical stage. Keep soil moist.": {
    en: "Critical stage. Keep soil moist.",
    hi: "यह महत्वपूर्ण अवस्था है। मिट्टी में नमी बनाए रखें।",
    pa: "ਇਹ ਮਹੱਤਵਪੂਰਨ ਅਵਸਥਾ ਹੈ। ਮਿੱਟੀ ਵਿੱਚ ਨਮੀ ਬਣਾਈ ਰੱਖੋ।",
  },
  "Most sensitive stage. A missed irrigation here causes poor grain set.": {
    en: "Most sensitive stage. A missed irrigation here causes poor grain set.",
    hi: "यह सबसे संवेदनशील अवस्था है। इस समय सिंचाई न करने से दाने ठीक से नहीं बनेंगे।",
    pa: "ਇਹ ਸਭ ਤੋਂ ਸੰਵੇਦਨਸ਼ੀਲ ਅਵਸਥਾ ਹੈ। ਇਸ ਸਮੇਂ ਸਿੰਚਾਈ ਨਾ ਕਰਨ ਨਾਲ ਦਾਣੇ ਠੀਕ ਤਰ੍ਹਾਂ ਨਹੀਂ ਬਣਨਗੇ।",
  },
  "Maintain moisture until the dough stage.": {
    en: "Maintain moisture until the dough stage.",
    hi: "दाना आटे जैसी अवस्था तक मिट्टी में नमी बनाए रखें।",
    pa: "ਦਾਣੇ ਦੀ ਆਟੇ ਵਰਗੀ ਅਵਸਥਾ ਤੱਕ ਮਿੱਟੀ ਵਿੱਚ ਨਮੀ ਬਣਾਈ ਰੱਖੋ।",
  },
  "Stop irrigation. Plan harvest.": {
    en: "Stop irrigation. Plan harvest.",
    hi: "सिंचाई बंद करें। कटाई की योजना बनाएँ।",
    pa: "ਸਿੰਚਾਈ ਬੰਦ ਕਰੋ। ਵਾਢੀ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।",
  },
  "Light irrigation. Avoid waterlogging of seed tubers.": {
    en: "Light irrigation. Avoid waterlogging of seed tubers.",
    hi: "हल्की सिंचाई करें। बीज कंदों में जलभराव न होने दें।",
    pa: "ਹਲਕੀ ਸਿੰਚਾਈ ਕਰੋ। ਬੀਜ ਵਾਲੀਆਂ ਗੰਢਾਂ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਨਾ ਹੋਣ ਦਿਓ।",
  },
  "Keep soil evenly moist.": {
    en: "Keep soil evenly moist.",
    hi: "मिट्टी में समान रूप से नमी बनाए रखें।",
    pa: "ਮਿੱਟੀ ਵਿੱਚ ਇਕਸਾਰ ਨਮੀ ਬਣਾਈ ਰੱਖੋ।",
  },
  "Water stress now reduces tuber number.": {
    en: "Water stress now reduces tuber number.",
    hi: "इस समय पानी की कमी से कंदों की संख्या घट सकती है।",
    pa: "ਇਸ ਸਮੇਂ ਪਾਣੀ ਦੀ ਘਾਟ ਨਾਲ ਗੰਢਾਂ ਦੀ ਗਿਣਤੀ ਘਟ ਸਕਦੀ ਹੈ।",
  },
  "Keep moisture even to avoid cracking and hollow heart.": {
    en: "Keep moisture even to avoid cracking and hollow heart.",
    hi: "दरारें और अंदर से खोखले कंद बनने से बचाने के लिए नमी समान रखें।",
    pa: "ਤਰੇੜਾਂ ਅਤੇ ਅੰਦਰੋਂ ਖੋਖਲੀਆਂ ਗੰਢਾਂ ਤੋਂ ਬਚਣ ਲਈ ਨਮੀ ਇਕਸਾਰ ਰੱਖੋ।",
  },
  "Stop irrigation about 10 days before haulm cutting so skins can set.": {
    en: "Stop irrigation about 10 days before haulm cutting so skins can set.",
    hi: "कंदों का छिलका सख्त होने के लिए पत्ते-काण्ड काटने से लगभग 10 दिन पहले सिंचाई बंद करें।",
    pa: "ਗੰਢਾਂ ਦੇ ਛਿਲਕੇ ਪੱਕਣ ਲਈ ਪੱਤੇ-ਤਣੇ ਕੱਟਣ ਤੋਂ ਲਗਭਗ 10 ਦਿਨ ਪਹਿਲਾਂ ਸਿੰਚਾਈ ਬੰਦ ਕਰੋ।",
  },
  "Keep moisture adequate for germination.": {
    en: "Keep moisture adequate for germination.",
    hi: "अंकुरण के लिए पर्याप्त नमी बनाए रखें।",
    pa: "ਅੰਕੁਰਣ ਲਈ ਢੁੱਕਵੀਂ ਨਮੀ ਬਣਾਈ ਰੱਖੋ।",
  },
  "Moisture stress reduces tiller number.": {
    en: "Moisture stress reduces tiller number.",
    hi: "नमी की कमी से कल्लों की संख्या घट सकती है।",
    pa: "ਨਮੀ ਦੀ ਘਾਟ ਨਾਲ ਫੁਟਾਰਿਆਂ ਦੀ ਗਿਣਤੀ ਘਟ ਸਕਦੀ ਹੈ।",
  },
  "Peak water demand. Do not let the crop wilt.": {
    en: "Peak water demand. Do not let the crop wilt.",
    hi: "यह पानी की सबसे अधिक आवश्यकता वाली अवस्था है। फसल को मुरझाने न दें।",
    pa: "ਇਸ ਅਵਸਥਾ ਵਿੱਚ ਪਾਣੀ ਦੀ ਸਭ ਤੋਂ ਵੱਧ ਲੋੜ ਹੁੰਦੀ ਹੈ। ਫ਼ਸਲ ਨੂੰ ਮੁਰਝਾਉਣ ਨਾ ਦਿਓ।",
  },
  "Stop irrigation 3-4 weeks before harvest to improve sugar content.": {
    en: "Stop irrigation 3-4 weeks before harvest to improve sugar content.",
    hi: "चीनी की मात्रा बढ़ाने के लिए कटाई से 3–4 सप्ताह पहले सिंचाई बंद करें।",
    pa: "ਖੰਡ ਦੀ ਮਾਤਰਾ ਵਧਾਉਣ ਲਈ ਵਾਢੀ ਤੋਂ 3–4 ਹਫ਼ਤੇ ਪਹਿਲਾਂ ਸਿੰਚਾਈ ਬੰਦ ਕਰੋ।",
  },
  "Irrigate at transplanting and keep soil moist for establishment.": {
    en: "Irrigate at transplanting and keep soil moist for establishment.",
    hi: "रोपाई के समय सिंचाई करें और पौधों की स्थापना के लिए मिट्टी नम रखें।",
    pa: "ਪਨੀਰੀ ਲਗਾਉਣ ਸਮੇਂ ਸਿੰਚਾਈ ਕਰੋ ਅਤੇ ਪੌਦਿਆਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਮਿੱਟੀ ਨਮੀ ਵਾਲੀ ਰੱਖੋ।",
  },
  "Regular light irrigation.": {
    en: "Regular light irrigation.",
    hi: "नियमित रूप से हल्की सिंचाई करें।",
    pa: "ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਹਲਕੀ ਸਿੰਚਾਈ ਕਰੋ।",
  },
  "Avoid water stress: flower drop. Keep moisture even.": {
    en: "Avoid water stress: flower drop. Keep moisture even.",
    hi: "पानी की कमी से फूल झड़ सकते हैं। मिट्टी में समान नमी बनाए रखें।",
    pa: "ਪਾਣੀ ਦੀ ਘਾਟ ਨਾਲ ਫੁੱਲ ਝੜ ਸਕਦੇ ਹਨ। ਮਿੱਟੀ ਵਿੱਚ ਇਕਸਾਰ ਨਮੀ ਰੱਖੋ।",
  },
  "Keep moisture even to prevent blossom-end rot.": {
    en: "Keep moisture even to prevent blossom-end rot.",
    hi: "फल के निचले सिरे पर सड़न से बचाने के लिए नमी समान रखें।",
    pa: "ਫਲ ਦੇ ਹੇਠਲੇ ਸਿਰੇ ਦੀ ਸੜਨ ਤੋਂ ਬਚਾਉਣ ਲਈ ਨਮੀ ਇਕਸਾਰ ਰੱਖੋ।",
  },
  "Even moisture avoids fruit cracking.": {
    en: "Even moisture avoids fruit cracking.",
    hi: "समान नमी बनाए रखने से फल फटने से बचते हैं।",
    pa: "ਇਕਸਾਰ ਨਮੀ ਨਾਲ ਫਲ ਫਟਣ ਤੋਂ ਬਚਦੇ ਹਨ।",
  },
  "Picking continues, so reduce but do not stop irrigation. Avoid heavy irrigation just before picking.": {
    en: "Picking continues, so reduce but do not stop irrigation. Avoid heavy irrigation just before picking.",
    hi: "तुड़ाई जारी रहने के कारण सिंचाई कम करें, लेकिन बंद न करें। तुड़ाई से ठीक पहले अधिक सिंचाई न करें।",
    pa: "ਤੋੜਾਈ ਜਾਰੀ ਹੋਣ ਕਰਕੇ ਸਿੰਚਾਈ ਘਟਾਓ ਪਰ ਬੰਦ ਨਾ ਕਰੋ। ਤੋੜਾਈ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਵੱਧ ਸਿੰਚਾਈ ਨਾ ਕਰੋ।",
  },
  "Life irrigation around day 3 after planting.": {
    en: "Life irrigation around day 3 after planting.",
    hi: "रोपण के लगभग तीसरे दिन जीवन-रक्षक सिंचाई करें।",
    pa: "ਲਗਾਉਣ ਤੋਂ ਲਗਭਗ ਤੀਜੇ ਦਿਨ ਜੀਵਨ-ਰੱਖਿਅਕ ਸਿੰਚਾਈ ਕਰੋ।",
  },
  "Irrigate every 7-10 days.": {
    en: "Irrigate every 7-10 days.",
    hi: "हर 7–10 दिन में सिंचाई करें।",
    pa: "ਹਰ 7–10 ਦਿਨਾਂ ਬਾਅਦ ਸਿੰਚਾਈ ਕਰੋ।",
  },
  "Irrigate every 20-30 days; avoid excess water.": {
    en: "Irrigate every 20-30 days; avoid excess water.",
    hi: "हर 20–30 दिन में सिंचाई करें और अधिक पानी से बचें।",
    pa: "ਹਰ 20–30 ਦਿਨਾਂ ਬਾਅਦ ਸਿੰਚਾਈ ਕਰੋ ਅਤੇ ਵਾਧੂ ਪਾਣੀ ਤੋਂ ਬਚੋ।",
  },
  "Irrigation need is low. Irrigate only if the field is clearly dry.": {
    en: "Irrigation need is low. Irrigate only if the field is clearly dry.",
    hi: "सिंचाई की आवश्यकता कम है। केवल खेत स्पष्ट रूप से सूखा होने पर सिंचाई करें।",
    pa: "ਸਿੰਚਾਈ ਦੀ ਲੋੜ ਘੱਟ ਹੈ। ਸਿਰਫ਼ ਖੇਤ ਸਪੱਸ਼ਟ ਤੌਰ 'ਤੇ ਸੁੱਕਾ ਹੋਣ 'ਤੇ ਸਿੰਚਾਈ ਕਰੋ।",
  },
  "Do not irrigate.": {
    en: "Do not irrigate.",
    hi: "सिंचाई न करें।",
    pa: "ਸਿੰਚਾਈ ਨਾ ਕਰੋ।",
  },
  "Dormant period. No irrigation needed.": {
    en: "Dormant period. No irrigation needed.",
    hi: "सुप्तावस्था की अवधि है। सिंचाई की आवश्यकता नहीं है।",
    pa: "ਇਹ ਸੁਪਤ ਅਵਸਥਾ ਦਾ ਸਮਾਂ ਹੈ। ਸਿੰਚਾਈ ਦੀ ਲੋੜ ਨਹੀਂ।",
  },
  "Dormant season. No irrigation needed.": {
    en: "Dormant season. No irrigation needed.",
    hi: "सुप्तावस्था का मौसम है। सिंचाई की आवश्यकता नहीं है।",
    pa: "ਇਹ ਸੁਪਤ ਅਵਸਥਾ ਦਾ ਸਮਾਂ ਹੈ। ਸਿੰਚਾਈ ਦੀ ਲੋੜ ਨਹੀਂ।",
  },
  "Avoid both drought and waterlogging.": {
    en: "Avoid both drought and waterlogging.",
    hi: "सूखे और जलभराव दोनों से बचें।",
    pa: "ਸੋਕੇ ਅਤੇ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਦੋਵਾਂ ਤੋਂ ਬਚੋ।",
  },
  "Keep moisture steady for fruit retention.": {
    en: "Keep moisture steady for fruit retention.",
    hi: "फल टिके रहने के लिए मिट्टी में स्थिर नमी बनाए रखें।",
    pa: "ਫਲਾਂ ਦੇ ਟਿਕੇ ਰਹਿਣ ਲਈ ਮਿੱਟੀ ਵਿੱਚ ਨਮੀ ਇਕਸਾਰ ਰੱਖੋ।",
  },
  "Steady moisture improves fruit size. Avoid waterlogging.": {
    en: "Steady moisture improves fruit size. Avoid waterlogging.",
    hi: "स्थिर नमी से फल का आकार बेहतर होता है। जलभराव से बचें।",
    pa: "ਇਕਸਾਰ ਨਮੀ ਨਾਲ ਫਲ ਦਾ ਆਕਾਰ ਵਧੀਆ ਹੁੰਦਾ ਹੈ। ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਤੋਂ ਬਚੋ।",
  },
  "Irrigate in prolonged dry weather; avoid waterlogging.": {
    en: "Irrigate in prolonged dry weather; avoid waterlogging.",
    hi: "लंबे समय तक सूखा रहने पर सिंचाई करें और जलभराव से बचें।",
    pa: "ਲੰਮੇ ਸਮੇਂ ਤੱਕ ਖੁਸ਼ਕ ਮੌਸਮ ਰਹਿਣ 'ਤੇ ਸਿੰਚਾਈ ਕਰੋ ਅਤੇ ਪਾਣੀ ਖੜ੍ਹਾ ਹੋਣ ਤੋਂ ਬਚੋ।",
  },
  "Avoid irrigation just before harvest; it hurts fruit quality and storage.": {
    en: "Avoid irrigation just before harvest; it hurts fruit quality and storage.",
    hi: "कटाई से ठीक पहले सिंचाई न करें; इससे फल की गुणवत्ता और भंडारण प्रभावित होता है।",
    pa: "ਵਾਢੀ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਸਿੰਚਾਈ ਨਾ ਕਰੋ; ਇਸ ਨਾਲ ਫਲ ਦੀ ਗੁਣਵੱਤਾ ਅਤੇ ਸਟੋਰੇਜ ਪ੍ਰਭਾਵਿਤ ਹੁੰਦੀ ਹੈ।",
  },
  "Irrigate in the dry season. Plant age is not recorded, so young plants may need closer attention.": {
    en: "Irrigate in the dry season. Plant age is not recorded, so young plants may need closer attention.",
    hi: "शुष्क मौसम में सिंचाई करें। पौधों की आयु दर्ज नहीं है, इसलिए छोटे पौधों पर विशेष ध्यान देने की आवश्यकता हो सकती है।",
    pa: "ਖੁਸ਼ਕ ਮੌਸਮ ਵਿੱਚ ਸਿੰਚਾਈ ਕਰੋ। ਪੌਦਿਆਂ ਦੀ ਉਮਰ ਦਰਜ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਛੋਟੇ ਪੌਦਿਆਂ ਵੱਲ ਖ਼ਾਸ ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ।",
  },
};

function translateDynamicReason(
  value: string,
  language: BackendLanguage
): string | null {
  const patterns: Array<
    [RegExp, (m: RegExpMatchArray) => Record<BackendLanguage, string>]
  > = [
    [
      /^Last irrigated (\d+) day\(s\) ago\. Next irrigation due around (.+?) \((\d+) day\(s\)\)\.$/,
      (m) => ({
        en: `Last irrigated ${m[1]} day(s) ago. Next irrigation due around ${m[2]} (${m[3]} day(s)).`,
        hi: `${m[1]} दिन पहले सिंचाई की गई थी। अगली सिंचाई लगभग ${m[2]} को देय है (${m[3]} दिन बाद)।`,
        pa: `${m[1]} ਦਿਨ ਪਹਿਲਾਂ ਸਿੰਚਾਈ ਕੀਤੀ ਗਈ ਸੀ। ਅਗਲੀ ਸਿੰਚਾਈ ਲਗਭਗ ${m[2]} ਨੂੰ ਕਰਨੀ ਹੈ (${m[3]} ਦਿਨ ਬਾਅਦ)।`,
      }),
    ],
    [
      /^No irrigation recorded yet\. The first irrigation is expected around (.+?) \(about (\d+) day\(s\)\)\. Tap 'I irrigated today' after you irrigate\.$/,
      (m) => ({
        en: `No irrigation recorded yet. The first irrigation is expected around ${m[1]} (about ${m[2]} day(s)). Tap 'I irrigated today' after you irrigate.`,
        hi: `अभी तक सिंचाई दर्ज नहीं है। पहली सिंचाई लगभग ${m[1]} को अपेक्षित है (लगभग ${m[2]} दिन बाद)। सिंचाई करने के बाद 'आज सिंचाई कर दी' दबाएँ।`,
        pa: `ਹਾਲੇ ਤੱਕ ਸਿੰਚਾਈ ਦਰਜ ਨਹੀਂ ਹੈ। ਪਹਿਲੀ ਸਿੰਚਾਈ ਲਗਭਗ ${m[1]} ਨੂੰ ਹੋਣ ਦੀ ਉਮੀਦ ਹੈ (ਲਗਭਗ ${m[2]} ਦਿਨ ਬਾਅਦ)। ਸਿੰਚਾਈ ਕਰਨ ਤੋਂ ਬਾਅਦ 'ਅੱਜ ਸਿੰਚਾਈ ਕਰ ਦਿੱਤੀ' ਦਬਾਓ।`,
      }),
    ],
    [
      /^Rain forecast delays the next irrigation by (\d+) day\(s\)\.$/,
      (m) => ({
        en: `Rain forecast delays the next irrigation by ${m[1]} day(s).`,
        hi: `बारिश के पूर्वानुमान के कारण अगली सिंचाई ${m[1]} दिन टाल दी गई है।`,
        pa: `ਮੀਂਹ ਦੀ ਭਵਿੱਖਬਾਣੀ ਕਾਰਨ ਅਗਲੀ ਸਿੰਚਾਈ ${m[1]} ਦਿਨ ਮੁਲਤਵੀ ਕੀਤੀ ਗਈ ਹੈ।`,
      }),
    ],
    [
      /^About ([\d.]+) mm of rain is forecast in the next 48 hours, so irrigation is deferred by (\d+) day\(s\)\. Check the field after the rain\.$/,
      (m) => ({
        en: `About ${m[1]} mm of rain is forecast in the next 48 hours, so irrigation is deferred by ${m[2]} day(s). Check the field after the rain.`,
        hi: `अगले 48 घंटों में लगभग ${m[1]} मिमी बारिश का पूर्वानुमान है, इसलिए सिंचाई ${m[2]} दिन टाल दी गई है। बारिश के बाद खेत की जाँच करें।`,
        pa: `ਅਗਲੇ 48 ਘੰਟਿਆਂ ਵਿੱਚ ਲਗਭਗ ${m[1]} ਮਿਲੀਮੀਟਰ ਮੀਂਹ ਦੀ ਭਵਿੱਖਬਾਣੀ ਹੈ, ਇਸ ਲਈ ਸਿੰਚਾਈ ${m[2]} ਦਿਨ ਮੁਲਤਵੀ ਕੀਤੀ ਗਈ ਹੈ। ਮੀਂਹ ਤੋਂ ਬਾਅਦ ਖੇਤ ਦੀ ਜਾਂਚ ਕਰੋ।`,
      }),
    ],
    [
      /^(Very hot spell|Hot spell|Cool weather) \(about ([\d.]+)°C\): (.+)\.$/,
      (m) => ({
        en: `${m[1]} (about ${m[2]}°C): ${m[3]}.`,
        hi: `${m[1] === "Cool weather" ? "ठंडा मौसम" : m[1] === "Very hot spell" ? "बहुत गर्म मौसम" : "गर्म मौसम"} (लगभग ${m[2]}°C): ${m[3] === "crop uses less water, interval lengthened" ? "फसल कम पानी उपयोग करती है, इसलिए सिंचाई का अंतराल बढ़ाया गया है" : "सिंचाई का अंतराल कम किया गया है"}।`,
        pa: `${m[1] === "Cool weather" ? "ਠੰਢਾ ਮੌਸਮ" : m[1] === "Very hot spell" ? "ਬਹੁਤ ਗਰਮ ਮੌਸਮ" : "ਗਰਮ ਮੌਸਮ"} (ਲਗਭਗ ${m[2]}°C): ${m[3] === "crop uses less water, interval lengthened" ? "ਫ਼ਸਲ ਘੱਟ ਪਾਣੀ ਵਰਤਦੀ ਹੈ, ਇਸ ਲਈ ਸਿੰਚਾਈ ਦਾ ਅੰਤਰ ਵਧਾਇਆ ਗਿਆ ਹੈ" : "ਸਿੰਚਾਈ ਦਾ ਅੰਤਰ ਘਟਾਇਆ ਗਿਆ ਹੈ"}।`,
      }),
    ],
    [
      /^The last recorded irrigation was (\d+) days ago\. If you have irrigated since, please log it so advice stays accurate\.$/,
      (m) => ({
        en: `The last recorded irrigation was ${m[1]} days ago. If you have irrigated since, please log it so advice stays accurate.`,
        hi: `पिछली सिंचाई ${m[1]} दिन पहले दर्ज की गई थी। यदि इसके बाद सिंचाई की है, तो सही सलाह पाने के लिए उसे दर्ज करें।`,
        pa: `ਪਿਛਲੀ ਸਿੰਚਾਈ ${m[1]} ਦਿਨ ਪਹਿਲਾਂ ਦਰਜ ਕੀਤੀ ਗਈ ਸੀ। ਜੇ ਇਸ ਤੋਂ ਬਾਅਦ ਸਿੰਚਾਈ ਕੀਤੀ ਹੈ, ਤਾਂ ਸਹੀ ਸਲਾਹ ਲਈ ਉਸਨੂੰ ਦਰਜ ਕਰੋ।`,
      }),
    ],
    [
      /^No irrigation has been recorded for this crop\. At the (.+) stage the first irrigation is due\. Irrigate now, then tap 'I irrigated today' so your schedule can start\. If you already irrigated earlier, log that date instead\.$/,
      (m) => ({
        en: `No irrigation has been recorded for this crop. At the ${m[1]} stage the first irrigation is due. Irrigate now, then tap 'I irrigated today' so your schedule can start. If you already irrigated earlier, log that date instead.`,
        hi: `इस फसल के लिए अभी तक सिंचाई दर्ज नहीं की गई है। ${m[1]} अवस्था में पहली सिंचाई का समय है। अभी सिंचाई करें और फिर 'आज सिंचाई कर दी' दबाएँ। यदि पहले ही सिंचाई कर चुके हैं, तो उसकी तारीख दर्ज करें।`,
        pa: `ਇਸ ਫ਼ਸਲ ਲਈ ਹਾਲੇ ਤੱਕ ਸਿੰਚਾਈ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਗਈ। ${m[1]} ਅਵਸਥਾ 'ਤੇ ਪਹਿਲੀ ਸਿੰਚਾਈ ਦਾ ਸਮਾਂ ਹੈ। ਹੁਣ ਸਿੰਚਾਈ ਕਰੋ ਅਤੇ ਫਿਰ 'ਅੱਜ ਸਿੰਚਾਈ ਕਰ ਦਿੱਤੀ' ਦਬਾਓ। ਜੇ ਪਹਿਲਾਂ ਹੀ ਸਿੰਚਾਈ ਕੀਤੀ ਹੈ, ਤਾਂ ਉਸਦੀ ਤਾਰੀਖ ਦਰਜ ਕਰੋ।`,
      }),
    ],
    [
      /^It has been (\d+) day\(s\) since the last irrigation\. At the (.+) stage the interval is about (\d+) day\(s\)(?:; irrigation is (\d+) day\(s\) overdue)?\.$/,
      (m) => ({
        en: `It has been ${m[1]} day(s) since the last irrigation. At the ${m[2]} stage the interval is about ${m[3]} day(s)${m[4] ? `; irrigation is ${m[4]} day(s) overdue` : ""}.`,
        hi: `पिछली सिंचाई को ${m[1]} दिन हो चुके हैं। ${m[2]} अवस्था में सिंचाई का अंतराल लगभग ${m[3]} दिन है${m[4] ? `; सिंचाई ${m[4]} दिन देरी से है` : ""}।`,
        pa: `ਪਿਛਲੀ ਸਿੰਚਾਈ ਨੂੰ ${m[1]} ਦਿਨ ਹੋ ਗਏ ਹਨ। ${m[2]} ਅਵਸਥਾ ਵਿੱਚ ਸਿੰਚਾਈ ਦਾ ਅੰਤਰ ਲਗਭਗ ${m[3]} ਦਿਨ ਹੈ${m[4] ? `; ਸਿੰਚਾਈ ${m[4]} ਦਿਨ ਲੇਟ ਹੈ` : ""}।`,
      }),
    ],
    [
      /^No irrigation recorded yet\. The first irrigation is not due before the (.+) stage\. If you have already irrigated, log the date\.$/,
      (m) => ({
        en: `No irrigation recorded yet. The first irrigation is not due before the ${m[1]} stage. If you have already irrigated, log the date.`,
        hi: `अभी तक सिंचाई दर्ज नहीं है। पहली सिंचाई ${m[1]} अवस्था से पहले आवश्यक नहीं है। यदि आप पहले ही सिंचाई कर चुके हैं, तो तारीख दर्ज करें।`,
        pa: `ਹਾਲੇ ਤੱਕ ਸਿੰਚਾਈ ਦਰਜ ਨਹੀਂ ਹੈ। ਪਹਿਲੀ ਸਿੰਚਾਈ ${m[1]} ਅਵਸਥਾ ਤੋਂ ਪਹਿਲਾਂ ਲੋੜੀਂਦੀ ਨਹੀਂ। ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਸਿੰਚਾਈ ਕੀਤੀ ਹੈ, ਤਾਂ ਤਾਰੀਖ ਦਰਜ ਕਰੋ।`,
      }),
    ],
    [
      /^Stage '(.+)' is not recognised for (.+); it was ignored\.$/,
      (m) => ({
        en: `Stage '${m[1]}' is not recognised for ${m[2]}; it was ignored.`,
        hi: `${m[2]} के लिए '${m[1]}' अवस्था पहचानी नहीं गई; इसे अनदेखा किया गया।`,
        pa: `${m[2]} ਲਈ '${m[1]}' ਅਵਸਥਾ ਪਛਾਣੀ ਨਹੀਂ ਗਈ; ਇਸਨੂੰ ਅਣਡਿੱਠਾ ਕੀਤਾ ਗਿਆ।`,
      }),
    ],
    [
      /^Good rain fell recently, so the first irrigation is pushed back a few days\.$/,
      () => ({
        en: "Good rain fell recently, so the first irrigation is pushed back a few days.",
        hi: "हाल ही में अच्छी बारिश हुई है, इसलिए पहली सिंचाई कुछ दिनों के लिए आगे बढ़ा दी गई है।",
        pa: "ਹਾਲ ਹੀ ਵਿੱਚ ਚੰਗਾ ਮੀਂਹ ਪਿਆ ਹੈ, ਇਸ ਲਈ ਪਹਿਲੀ ਸਿੰਚਾਈ ਕੁਝ ਦਿਨਾਂ ਲਈ ਅੱਗੇ ਕਰ ਦਿੱਤੀ ਗਈ ਹੈ।",
      }),
    ],
    [
      /^Heavy rain on (\d{2} \w{3}) was counted as an irrigation\.$/,
      (m) => ({
        en: `Heavy rain on ${m[1]} was counted as an irrigation.`,
        hi: `${m[1]} को हुई भारी बारिश को एक सिंचाई के रूप में गिना गया।`,
        pa: `${m[1]} ਨੂੰ ਪਏ ਭਾਰੀ ਮੀਂਹ ਨੂੰ ਇੱਕ ਸਿੰਚਾਈ ਵਜੋਂ ਗਿਣਿਆ ਗਿਆ।`,
      }),
    ],
    [
      /^The crop is at the (.+) stage\. Irrigation is not recommended now\.$/,
      (m) => ({
        en: `The crop is at the ${m[1]} stage. Irrigation is not recommended now.`,
        hi: `फसल ${m[1]} अवस्था में है। अभी सिंचाई करने की सलाह नहीं दी जाती।`,
        pa: `ਫ਼ਸਲ ${m[1]} ਅਵਸਥਾ ਵਿੱਚ ਹੈ। ਇਸ ਸਮੇਂ ਸਿੰਚਾਈ ਦੀ ਸਲਾਹ ਨਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ।`,
      }),
    ],
    [
      /^Selected stage '(.+)' does not match (.+) days since sowing \(typically '(.+)'\)\. Please confirm the crop stage\.$/,
      (m) => ({
        en: `Selected stage '${m[1]}' does not match ${m[2]} days since sowing (typically '${m[3]}'). Please confirm the crop stage.`,
        hi: `चुनी गई अवस्था '${m[1]}' बुवाई के ${m[2]} दिन बाद की अवधि से मेल नहीं खाती (आमतौर पर '${m[3]}' होती है)। कृपया फसल की अवस्था की पुष्टि करें।`,
        pa: `ਚੁਣੀ ਹੋਈ ਅਵਸਥਾ '${m[1]}' ਬਿਜਾਈ ਤੋਂ ${m[2]} ਦਿਨਾਂ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ (ਆਮ ਤੌਰ 'ਤੇ '${m[3]}' ਹੁੰਦੀ ਹੈ)। ਕਿਰਪਾ ਕਰਕੇ ਫ਼ਸਲ ਦੀ ਅਵਸਥਾ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।`,
      }),
    ],
  ];

  for (const [pattern, build] of patterns) {
    const match = value.match(pattern);
    if (match) return build(match)[language];
  }

  return null;
}

export function translateBackendText(
  text: string | null | undefined,
  language: BackendLanguage
): string {
  if (!text) return "";
  if (language === "en") return text;

  if (backendExact[text]) {
    return backendExact[text][language];
  }

  if (adviceTranslations[text]) {
    return adviceTranslations[text][language];
  }

  const dynamic = translateDynamicReason(text, language);
  if (dynamic) return dynamic;

  const replacements: Array<
    [RegExp, Record<BackendLanguage, string>]
  > = [
    [
      /^The field is reported as too wet\.$/,
      {
        en: "The field is reported as too wet.",
        hi: "खेत की मिट्टी में बहुत अधिक नमी बताई गई है।",
        pa: "ਖੇਤ ਦੀ ਮਿੱਟੀ ਵਿੱਚ ਬਹੁਤ ਜ਼ਿਆਦਾ ਨਮੀ ਦੱਸੀ ਗਈ ਹੈ।",
      },
    ],
    [
      /^The field is reported as too dry\.$/,
      {
        en: "The field is reported as too dry.",
        hi: "खेत की मिट्टी बहुत सूखी बताई गई है।",
        pa: "ਖੇਤ ਦੀ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਦੱਸੀ ਗਈ ਹੈ।",
      },
    ],
  ];

  for (const [pattern, translations] of replacements) {
    if (pattern.test(text)) return translations[language];
  }
    const monthNames: Record<
    "hi" | "pa",
    string[]
  > = {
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

  const monthAbbreviations = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  let localizedText = text;

  monthAbbreviations.forEach((month, index) => {
    localizedText = localizedText.replace(
      new RegExp(`\\b${month}\\b`, "g"),
      monthNames[language][index]
    );
  });

  return localizedText;
  // Unknown backend messages remain unchanged until a translation is added.
  
}

const stageTranslations: Record<
  string,
  Record<BackendLanguage, string>
> = {
  Establishment: {
    en: "Establishment",
    hi: "स्थापना अवस्था",
    pa: "ਸਥਾਪਨਾ ਅਵਸਥਾ",
  },
  "Crown Root Initiation": {
      en: "Crown Root Initiation",
      hi: "मुकुट जड़ निकलने की अवस्था",
      pa: "ਤਾਜ ਜੜ੍ਹ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ",
    },
  Tillering: {
    en: "Tillering",
    hi: "कल्ले निकलने की अवस्था",
    pa: "ਫੁਟਾਰੇ ਦੀ ਅਵਸਥਾ",
  },
  "Jointing/Booting": {
    en: "Jointing/Booting",
    hi: "तना बढ़ने और बूटिंग की अवस्था",
    pa: "ਤਣਾ ਵਧਣ ਅਤੇ ਬੂਟਿੰਗ ਦੀ ਅਵਸਥਾ",
  },
  "Heading/Flowering": {
    en: "Heading/Flowering",
    hi: "बालियाँ निकलने और फूल आने की अवस्था",
    pa: "ਸਿੱਟੇ ਨਿਕਲਣ ਅਤੇ ਫੁੱਲ ਆਉਣ ਦੀ ਅਵਸਥਾ",
  },
  "Panicle Initiation": {
    en: "Panicle Initiation",
    hi: "बालियाँ बनने की शुरुआत",
    pa: "ਸਿੱਟੇ ਬਣਨ ਦੀ ਸ਼ੁਰੂਆਤ",
  },
  "Grain filling": {
    en: "Grain filling",
    hi: "दाना भरने की अवस्था",
    pa: "ਦਾਣਾ ਭਰਨ ਦੀ ਅਵਸਥਾ",
  },
  "Grain Filling": {
    en: "Grain Filling",
    hi: "दाना भरने की अवस्था",
    pa: "ਦਾਣਾ ਭਰਨ ਦੀ ਅਵਸਥਾ",
  },
  Maturity: {
    en: "Maturity",
    hi: "परिपक्वता",
    pa: "ਪੱਕਣ ਦੀ ਅਵਸਥਾ",
  },
  Harvest: {
    en: "Harvest",
    hi: "कटाई",
    pa: "ਵਾਢੀ",
  },
  Vegetative: {
    en: "Vegetative",
    hi: "वानस्पतिक अवस्था",
    pa: "ਬਨਸਪਤੀ ਅਵਸਥਾ",
  },
  "Pre-tasselling": {
    en: "Pre-tasselling",
    hi: "टैसल निकलने से पहले की अवस्था",
    pa: "ਟੈਸਲ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਅਵਸਥਾ",
  },
  Tasselling: {
    en: "Tasselling",
    hi: "टैसल निकलने की अवस्था",
    pa: "ਟੈਸਲ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ",
  },
  Silking: {
    en: "Silking",
    hi: "सिल्क निकलने की अवस्था",
    pa: "ਸਿਲਕ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ",
  },
  "Stolon Formation": {
    en: "Stolon Formation",
    hi: "स्टोलोन बनने की अवस्था",
    pa: "ਸਟੋਲਨ ਬਣਨ ਦੀ ਅਵਸਥਾ",
  },
  "Tuber Initiation": {
    en: "Tuber Initiation",
    hi: "कंद बनने की शुरुआत",
    pa: "ਗੰਢ ਬਣਨ ਦੀ ਸ਼ੁਰੂਆਤ",
  },
  "Tuber Bulking": {
    en: "Tuber Bulking",
    hi: "कंद के विकास की अवस्था",
    pa: "ਗੰਢ ਦੇ ਵਿਕਾਸ ਦੀ ਅਵਸਥਾ",
  },
  "Grand Growth": {
    en: "Grand Growth",
    hi: "तेज़ वृद्धि की अवस्था",
    pa: "ਤੇਜ਼ ਵਾਧੇ ਦੀ ਅਵਸਥਾ",
  },
  "Fruit Set": {
    en: "Fruit Set",
    hi: "फल बनने की अवस्था",
    pa: "ਫਲ ਬਣਨ ਦੀ ਅਵਸਥਾ",
  },
  "Fruit Development": {
    en: "Fruit Development",
    hi: "फल विकास की अवस्था",
    pa: "ਫਲ ਵਿਕਾਸ ਦੀ ਅਵਸਥਾ",
  },
  Dormancy: {
    en: "Dormancy",
    hi: "सुप्तावस्था",
    pa: "ਸੁਪਤ ਅਵਸਥਾ",
  },
  "Active Growth": {
    en: "Active Growth",
    hi: "सक्रिय वृद्धि",
    pa: "ਸਰਗਰਮ ਵਾਧਾ",
  },
  Flowering: {
    en: "Flowering",
    hi: "फूल आने की अवस्था",
    pa: "ਫੁੱਲ ਆਉਣ ਦੀ ਅਵਸਥਾ",
  },
  Germination: {
    en: "Germination",
    hi: "अंकुरण",
    pa: "ਅੰਕੁਰਣ",
  },
  Transplanting: {
    en: "Transplanting",
    hi: "रोपाई",
    pa: "ਪਨੀਰੀ ਲਗਾਉਣਾ",
  },
  "Knee-high": {
    en: "Knee-high",
    hi: "घुटने तक की अवस्था",
    pa: "ਗੋਡੇ ਜਿੰਨੀ ਉਚਾਈ ਦੀ ਅਵਸਥਾ",
  },
  Dough: {
    en: "Dough",
    hi: "आटे जैसी दाने की अवस्था",
    pa: "ਦਾਣੇ ਦੀ ਆਟੇ ਵਰਗੀ ਅਵਸਥਾ",
  },
  Harvesting: {
    en: "Harvesting",
    hi: "कटाई",
    pa: "ਵਾਢੀ",
  },
};

export function translateCropStage(
  stage: string | null | undefined,
  language: BackendLanguage
): string {
  if (!stage) return "";
  return stageTranslations[stage]?.[language] ?? stage;
}

export function translateCropName(
  crop: string | null | undefined,
  language: IrrigationLanguage
): string {
  if (!crop) return "";

  const crops: Record<string, Record<IrrigationLanguage, string>> = {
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
    maize: {
      en: "Maize",
      hi: "मक्का",
      pa: "ਮੱਕੀ",
    },
    potato: {
      en: "Potato",
      hi: "आलू",
      pa: "ਆਲੂ",
    },
    sugarcane: {
      en: "Sugarcane",
      hi: "गन्ना",
      pa: "ਗੰਨਾ",
    },
    tomato: {
      en: "Tomato",
      hi: "टमाटर",
      pa: "ਟਮਾਟਰ",
    },
    apple: {
      en: "Apple",
      hi: "सेब",
      pa: "ਸੇਬ",
    },
    tea: {
      en: "Tea",
      hi: "चाय",
      pa: "ਚਾਹ",
    },
    cassava: {
      en: "Cassava",
      hi: "कसावा",
      pa: "ਕਸਾਵਾ",
    },
  };

  return crops[crop.trim().toLowerCase()]?.[language] ?? crop;
}

export function translateSoilType(
  soil: string | null | undefined,
  language: IrrigationLanguage
): string {
  if (!soil) return "";

  const soils: Record<string, Record<IrrigationLanguage, string>> = {
    loamy: {
      en: "Loamy",
      hi: "दोमट मिट्टी",
      pa: "ਦੋਮਟ ਮਿੱਟੀ",
    },
    sandy: {
      en: "Sandy",
      hi: "बलुई मिट्टी",
      pa: "ਰੇਤਲੀ ਮਿੱਟੀ",
    },
    clay: {
      en: "Clay",
      hi: "चिकनी मिट्टी",
      pa: "ਚੀਕਣੀ ਮਿੱਟੀ",
    },
    clayey: {
      en: "Clayey",
      hi: "चिकनी मिट्टी",
      pa: "ਚੀਕਣੀ ਮਿੱਟੀ",
    },
    silty: {
      en: "Silty",
      hi: "गाद वाली मिट्टी",
      pa: "ਗਾਦ ਵਾਲੀ ਮਿੱਟੀ",
    },
    sandy_loam: {
      en: "Sandy loam",
      hi: "बलुई दोमट मिट्टी",
      pa: "ਰੇਤਲੀ ਦੋਮਟ ਮਿੱਟੀ",
    },
    clay_loam: {
      en: "Clay loam",
      hi: "चिकनी दोमट मिट्टी",
      pa: "ਚੀਕਣੀ ਦੋਮਟ ਮਿੱਟੀ",
    },
  };

  return soils[soil.trim().toLowerCase()]?.[language] ?? soil;
}