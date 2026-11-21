export type FertilizerLanguage = "en" | "hi" | "pa";

const HI: Record<string, string> = {
  "SMART FERTILIZER ADVISORY":"स्मार्ट उर्वरक सलाह", "Language":"भाषा", "Fertilizer Planner":"उर्वरक योजनाकार", "Select farm":"खेत चुनें", "No farm found":"कोई खेत नहीं मिला", "Add a farm to view its fertilizer recommendations.":"उर्वरक संबंधी सुझाव देखने के लिए पहले एक खेत जोड़ें।", "Fertilizer assessment":"उर्वरक आकलन", "nutrient plan":"पोषक तत्व योजना", "Fertilizer guidance for crop. Check the quantities below and follow the suggested application time.":"फसल के लिए उर्वरक संबंधी सुझाव। नीचे दी गई मात्रा जाँचें और बताई गई समय-सारणी के अनुसार प्रयोग करें।", "Select your crop details and update the recommendation.":"फसल का विवरण चुनें और सुझाव अपडेट करें।", "Refresh advice":"सलाह रीफ़्रेश करें", "What to apply":"क्या डालें", "Recommended amount for one acre.":"एक एकड़ के लिए सुझाई गई मात्रा।", "Fertilizer needed per acre":"प्रति एकड़ आवश्यक उर्वरक", "Fertilizer needed for each tree":"प्रत्येक पेड़ के लिए आवश्यक उर्वरक", "Nutrients needed per acre":"प्रति एकड़ आवश्यक पोषक तत्व", "Nutrients needed per hectare":"प्रति हेक्टेयर आवश्यक पोषक तत्व", "When to apply":"कब डालें", "Guidance is based on published agricultural recommendations, including PAU, ICAR and agricultural university sources.":"यह सलाह PAU, ICAR और कृषि विश्वविद्यालयों की प्रकाशित कृषि अनुशंसाओं पर आधारित है।", "No verified quantities are available yet. Please use a soil test and expert advice.":"अभी सत्यापित मात्रा उपलब्ध नहीं है। कृपया मिट्टी की जाँच और विशेषज्ञ की सलाह लें।", "A few things to remember":"कुछ महत्वपूर्ण बातें", "Show less":"कम दिखाएँ", "Show more":"और दिखाएँ", "Soil and Farm Information":"मिट्टी और खेत की जानकारी", "Farm details":"खेत का विवरण", "Crop":"फसल", "State":"राज्य", "District":"ज़िला", "Crop variety / type":"फसल की किस्म / प्रकार", "Growth stage":"विकास अवस्था", "Season":"मौसम", "Farm area":"खेत का क्षेत्रफल", "Area unit":"क्षेत्रफल की इकाई", "Irrigation method":"सिंचाई का तरीका", "Organic manure applied":"डाली गई जैविक खाद", "Select crop":"फसल चुनें", "Select state":"राज्य चुनें", "Select district":"ज़िला चुनें", "Enter district":"ज़िले का नाम दर्ज करें", "Select variety / type":"किस्म / प्रकार चुनें", "Select current stage":"वर्तमान अवस्था चुनें", "Select season":"मौसम चुनें", "Enter land area":"खेत का क्षेत्रफल दर्ज करें", "Acre":"एकड़", "Hectare":"हेक्टेयर", "Select irrigation":"सिंचाई का तरीका चुनें", "Select if applied":"यदि डाली है तो चुनें", "Previous crop":"पिछली फसल", "Not known":"पता नहीं", "Don't know":"पता नहीं", "Yes":"हाँ", "No":"नहीं", "Did the wheat crop get its full phosphorus (DAP / SSP) dose?":"क्या गेहूँ की फसल को फॉस्फोरस (DAP / SSP) की पूरी अनुशंसित मात्रा मिली थी?", "Soil test results":"मिट्टी जाँच के परिणाम", "Soil pH":"मिट्टी का pH", "Nitrogen in soil":"मिट्टी में नाइट्रोजन", "Phosphorus in soil":"मिट्टी में फॉस्फोरस", "Potassium in soil":"मिट्टी में पोटैशियम", "Sulphur in soil":"मिट्टी में सल्फर", "If you have a soil test report, enter the values shown. Leave unknown details blank.":"यदि आपके पास मिट्टी जाँच की रिपोर्ट है, तो उसमें दिए गए मान भरें। जिनकी जानकारी नहीं है, उन्हें खाली छोड़ दें।", "Clear fields":"फ़ील्ड साफ़ करें", "Updating assessment...":"आकलन अपडेट हो रहा है...", "Update recommendation":"सुझाव अपडेट करें", "Get your soil tested":"मिट्टी की जाँच करवाएँ", "A soil test shows which nutrients your field needs and gives a more accurate recommendation.":"मिट्टी की जाँच से पता चलता है कि खेत को किन पोषक तत्वों की आवश्यकता है और अधिक सटीक सुझाव मिलता है।", "Select soil test report":"मिट्टी जाँच रिपोर्ट चुनें", "Report selected":"रिपोर्ट चुनी गई", "Remove":"हटाएँ", "The report is not read automatically. Please type its values in the form above.":"रिपोर्ट अपने-आप पढ़ी नहीं जाती। कृपया उसके मान ऊपर दिए गए फ़ॉर्म में दर्ज करें।", "Supported formats: PDF, JPG and PNG.":"समर्थित फ़ाइल प्रारूप: PDF, JPG और PNG।", "Loading your farms...":"आपके खेत लोड हो रहे हैं...", "soil":"मिट्टी", "your crop":"आपकी फसल", "Please select a farm first.":"कृपया पहले एक खेत चुनें।", "Soil pH must be between 0 and 14.":"मिट्टी का pH 0 से 14 के बीच होना चाहिए।", "Farm area must be more than zero.":"खेत का क्षेत्रफल शून्य से अधिक होना चाहिए।", "Unable to load your farms. Please try again.":"आपके खेत लोड नहीं हो सके। कृपया दोबारा प्रयास करें।", "Unable to load fertilizer advice for this farm.":"इस खेत के लिए उर्वरक सलाह लोड नहीं हो सकी।", "Unable to refresh fertilizer advice.":"उर्वरक सलाह रीफ़्रेश नहीं हो सकी।", "Please select a PDF, JPG or PNG report.":"कृपया PDF, JPG या PNG रिपोर्ट चुनें।", "This crop is not supported yet. Please contact your local agriculture officer.":"यह फसल अभी समर्थित नहीं है। कृपया अपने स्थानीय कृषि अधिकारी से संपर्क करें।",
  "Andhra Pradesh":"आंध्र प्रदेश",
  "Arunachal Pradesh":"अरुणाचल प्रदेश",
  "Assam":"असम",
  "Bihar":"बिहार",
  "Chhattisgarh":"छत्तीसगढ़",
  "Goa":"गोवा",
  "Gujarat":"गुजरात",
  "Haryana":"हरियाणा",
  "Himachal Pradesh":"हिमाचल प्रदेश",
  "Jharkhand":"झारखंड",
  "Karnataka":"कर्नाटक",
  "Kerala":"केरल",
  "Madhya Pradesh":"मध्य प्रदेश",
  "Maharashtra":"महाराष्ट्र",
  "Manipur":"मणिपुर",
  "Meghalaya":"मेघालय",
  "Mizoram":"मिज़ोरम",
  "Nagaland":"नागालैंड",
  "Odisha":"ओडिशा",
  "Punjab":"पंजाब",
  "Rajasthan":"राजस्थान",
  "Sikkim":"सिक्किम",
  "Tamil Nadu":"तमिलनाडु",
  "Telangana":"तेलंगाना",
  "Tripura":"त्रिपुरा",
  "Uttar Pradesh":"उत्तर प्रदेश",
  "Uttarakhand":"उत्तराखंड",
  "West Bengal":"पश्चिम बंगाल",
  "Andaman and Nicobar Islands":"अंडमान और निकोबार द्वीपसमूह",
  "Chandigarh":"चंडीगढ़",
  "Dadra and Nagar Haveli and Daman and Diu":"दादरा और नगर हवेली तथा दमन और दीव",
  "Delhi":"दिल्ली",
  "Jammu and Kashmir":"जम्मू और कश्मीर",
  "Ladakh":"लद्दाख",
  "Lakshadweep":"लक्षद्वीप",
  "Puducherry":"पुडुचेरी",
  "No product quantities provided.":"उत्पादों की मात्रा उपलब्ध नहीं है।", "Not needed":"आवश्यक नहीं", "Only if soil test is low":"केवल मिट्टी परीक्षण में कमी होने पर", "Nitrogen":"नाइट्रोजन", "Phosphorus":"फॉस्फोरस", "Potassium":"पोटैशियम",
  "Low":"कम", "Deficient":"कमी", "Medium":"मध्यम", "Adequate":"पर्याप्त", "Sufficient":"पर्याप्त", "High":"उच्च", "Very high":"बहुत अधिक", "Excess":"अत्यधिक", "Apple":"सेब", "Cassava":"कसावा", "Maize":"मक्का", "Potato":"आलू", "Rice":"धान", "Sugarcane":"गन्ना", "Tea":"चाय", "Tomato":"टमाटर", "Wheat":"गेहूँ", "General / not specified":"सामान्य / निर्दिष्ट नहीं", "General / standard":"सामान्य / मानक", "Hybrid":"संकर", "High-yielding type":"अधिक उपज देने वाली किस्म", "Local / M-4 type":"स्थानीय / M-4 प्रकार", "PAU Group A varieties":"PAU समूह A की किस्में", "PAU Group B varieties":"PAU समूह B की किस्में", "Basmati - 36 kg N group":"बासमती - 36 किग्रा N समूह", "Basmati - 54 kg N group":"बासमती - 54 किग्रा N समूह", "Irrigated":"सिंचित", "Rainfed":"वर्षा आधारित", "Farmyard manure (FYM)":"गोबर की सड़ी खाद (FYM)", "Pressmud":"प्रेसमड", "Poultry manure":"मुर्गी खाद", "Gobar gas slurry":"गोबर गैस स्लरी", "Green manure":"हरी खाद", "Summer moong residue":"ग्रीष्मकालीन मूँग का अवशेष", "None / not applied":"कोई नहीं / नहीं डाली", "Kharif (summer)":"खरीफ (ग्रीष्म)", "Rabi (winter)":"रबी (शीत)", "Zaid (spring)":"ज़ायद (वसंत)", "Other":"अन्य", "Fallow / none":"परती / कोई नहीं", "Dormant / winter":"सुप्तावस्था / सर्दी", "Before flowering":"फूल आने से पहले", "Fruit set":"फल लगना", "Fruit development":"फल विकास", "After harvest":"कटाई के बाद", "Land preparation":"भूमि की तैयारी", "Planting":"रोपाई / बुवाई", "Establishment":"स्थापना अवस्था", "45-60 days after planting":"रोपण के 45-60 दिन बाद", "Root bulking":"जड़ का मोटा होना", "Maturity":"परिपक्वता", "Sowing":"बुवाई", "Early growth":"प्रारंभिक वृद्धि", "Knee-high":"घुटने तक ऊँचाई", "Tasseling / flowering":"भुट्टे में बालियाँ / फूल आना", "Grain filling":"दाना भरना", "Emergence":"अंकुर निकलना", "Earthing-up":"मिट्टी चढ़ाना", "Tuber development":"कंद विकास", "Nursery":"नर्सरी", "Transplanting":"रोपाई", "Direct seeding":"सीधी बुवाई", "Early tillering":"प्रारंभिक कल्ले निकलना", "Active tillering":"सक्रिय कल्ले निकलना", "Panicle initiation":"बालियाँ बनने की शुरुआत", "Flowering":"फूल आना", "Germination":"अंकुरण", "Grand growth":"तीव्र वृद्धि", "Ratoon establishment":"पेड़ी फसल की स्थापना", "Young plant - year 1":"नया पौधा - पहला वर्ष", "Young plant - year 2":"नया पौधा - दूसरा वर्ष", "Young plant - year 3":"नया पौधा - तीसरा वर्ष", "Young plant - year 4+":"नया पौधा - चौथा वर्ष और आगे", "Mature / pruned bush":"परिपक्व / छँटी हुई झाड़ी", "30 days after planting":"रोपण के 30 दिन बाद", "Harvesting":"कटाई",
  'Enter what you know. Leave fields blank if you do not have the information.': 'जो जानकारी उपलब्ध है, उसे भरें। जिन विवरणों की जानकारी नहीं है, उन्हें खाली छोड़ दें।',
  'Apply the basal phosphorus source at sowing.': 'बुवाई के समय फॉस्फोरस का आधार उर्वरक डालें।',
  'Use the PAU wheat nitrogen schedule, with the first irrigation around crown-root initiation; adjust timing for sowing date and field conditions.':
'पीएयू की गेहूँ नाइट्रोजन समय-सारणी अपनाएँ। पहली सिंचाई मुकुट-जड़ बनने की अवस्था के आसपास करें; बुवाई की तारीख और खेत की परिस्थितियों के अनुसार समय बदलें।',

"Use the PAU LCC guidance at the second irrigation where applicable; LCC thresholds and doses are included in LCC['wheat'].":

"जहाँ लागू हो, दूसरी सिंचाई के समय पीएयू के एल.सी.सी. दिशा-निर्देशों का पालन करें। एल.सी.सी. की सीमाएँ और मात्राएँ गेहूँ के लिए निर्धारित सारणी में दी गई हैं।",
  'PAU Punjab recommendation.': 'यह पंजाब कृषि विश्वविद्यालय (PAU), पंजाब की सिफ़ारिश है।',
  'DAP and SSP are alternative phosphorus sources, not cumulative.': 'डी.ए.पी और एस.एस.पी फॉस्फोरस के वैकल्पिक स्रोत हैं; इनकी मात्राएँ जोड़कर न डालें।',
  'Deduct DAP nitrogen credit from urea when DAP is used.': 'DAP का उपयोग करने पर उससे मिलने वाली नाइट्रोजन की मात्रा को यूरिया की मात्रा से घटाएँ।',
  'Urea': 'यूरिया',
  'Urea fertilizer': 'यूरिया',
  'DAP': 'डी.ए.पी',
  'Dap': 'डी.ए.पी',
  'SSP': 'एस.एस.पी',
  'Ssp': 'एस.एस.पी',
  'MOP': 'एम.ओ.पी',
  'Mop': 'एम.ओ.पी',
  "PAU": "पीएयू",
  "LCC": "एल.सी.सी.",
  "PAU wheat nitrogen schedule": "पीएयू की गेहूँ नाइट्रोजन समय-सारणी",
  "PAU guidance": "पीएयू के दिशा-निर्देश",
  
  'Use my saved crop:': 'मेरी सहेजी गई फसल का उपयोग करें:',
  'My farm': 'मेरा खेत',
 
  'Crown root initiation': 'मुकुट-जड़ अवस्था की शुरुआत',
  'Tillering': 'कल्ले निकलने की अवस्था',
  'Jointing': 'तने में गाँठ बनने की अवस्था',
  'Booting': 'बालियाँ निकलने से पहले की अवस्था',
  
 
  
  "Loam": "दोमट",
  "Loamy": "दोमट",
  "Sandy": "रेतीली",
  "Clay": "चिकनी",
  "Clayey": "चिकनी",
  "Silty": "गादयुक्त",
  "Silt": "गादयुक्त",
  "Sandy loam": "बलुई दोमट",
  "Clay loam": "चिकनी दोमट",
  "Silty loam": "गादयुक्त दोमट",
  "Loamy sand": "दोमट रेतीली",
  "Black soil": "काली मिट्टी",
  "Red soil": "लाल मिट्टी",
  "Alluvial soil": "जलोढ़ मिट्टी",
  "Laterite soil": "लैटेराइट मिट्टी",

};

const PA: Record<string, string> = {
  "SMART FERTILIZER ADVISORY":"ਸਮਾਰਟ ਖਾਦ ਸਲਾਹ", "Language":"ਭਾਸ਼ਾ", "Fertilizer Planner":"ਖਾਦ ਯੋਜਨਾਕਾਰ", "Select farm":"ਖੇਤ ਚੁਣੋ", "No farm found":"ਕੋਈ ਖੇਤ ਨਹੀਂ ਮਿਲਿਆ", "Add a farm to view its fertilizer recommendations.":"ਖਾਦ ਸੰਬੰਧੀ ਸਿਫ਼ਾਰਸ਼ਾਂ ਵੇਖਣ ਲਈ ਪਹਿਲਾਂ ਖੇਤ ਸ਼ਾਮਲ ਕਰੋ।", "Fertilizer assessment":"ਖਾਦ ਮੁਲਾਂਕਣ", "nutrient plan":"ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਯੋਜਨਾ", "Fertilizer guidance for crop. Check the quantities below and follow the suggested application time.":"ਫ਼ਸਲ ਲਈ ਖਾਦ ਸੰਬੰਧੀ ਸਲਾਹ। ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਮਾਤਰਾਵਾਂ ਜਾਂਚੋ ਅਤੇ ਦੱਸੇ ਸਮੇਂ ਅਨੁਸਾਰ ਖਾਦ ਪਾਓ।", "Select your crop details and update the recommendation.":"ਆਪਣੀ ਫ਼ਸਲ ਦਾ ਵੇਰਵਾ ਚੁਣੋ ਅਤੇ ਸਿਫ਼ਾਰਸ਼ ਅੱਪਡੇਟ ਕਰੋ।", "Refresh advice":"ਸਲਾਹ ਤਾਜ਼ਾ ਕਰੋ", "What to apply":"ਕੀ ਪਾਉਣਾ ਹੈ", "Recommended amount for one acre.":"ਇੱਕ ਏਕੜ ਲਈ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਮਾਤਰਾ।", "Fertilizer needed per acre":"ਪ੍ਰਤੀ ਏਕੜ ਲੋੜੀਂਦੀ ਖਾਦ", "Fertilizer needed for each tree":"ਹਰ ਰੁੱਖ ਲਈ ਲੋੜੀਂਦੀ ਖਾਦ", "Nutrients needed per acre":"ਪ੍ਰਤੀ ਏਕੜ ਲੋੜੀਂਦੇ ਪੋਸ਼ਕ ਤੱਤ", "Nutrients needed per hectare":"ਪ੍ਰਤੀ ਹੈਕਟੇਅਰ ਲੋੜੀਂਦੇ ਪੋਸ਼ਕ ਤੱਤ", "When to apply":"ਕਦੋਂ ਪਾਉਣੀ ਹੈ", "Guidance is based on published agricultural recommendations, including PAU, ICAR and agricultural university sources.":"ਇਹ ਸਲਾਹ PAU, ICAR ਅਤੇ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀਆਂ ਦੀਆਂ ਪ੍ਰਕਾਸ਼ਿਤ ਸਿਫ਼ਾਰਸ਼ਾਂ 'ਤੇ ਆਧਾਰਿਤ ਹੈ।", "No verified quantities are available yet. Please use a soil test and expert advice.":"ਹਾਲੇ ਤਸਦੀਕਸ਼ੁਦਾ ਮਾਤਰਾਵਾਂ ਉਪਲਬਧ ਨਹੀਂ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਅਤੇ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਲਵੋ।", "A few things to remember":"ਕੁਝ ਜ਼ਰੂਰੀ ਗੱਲਾਂ", "Show less":"ਘੱਟ ਦਿਖਾਓ", "Show more":"ਹੋਰ ਦਿਖਾਓ", "Soil and Farm Information":"ਮਿੱਟੀ ਅਤੇ ਖੇਤ ਦੀ ਜਾਣਕਾਰੀ", "Farm details":"ਖੇਤ ਦਾ ਵੇਰਵਾ", "Crop":"ਫ਼ਸਲ", "State":"ਰਾਜ", "District":"ਜ਼ਿਲ੍ਹਾ", "Crop variety / type":"ਫ਼ਸਲ ਦੀ ਕਿਸਮ / ਪ੍ਰਕਾਰ", "Growth stage":"ਵਿਕਾਸ ਦੀ ਅਵਸਥਾ", "Season":"ਮੌਸਮ", "Farm area":"ਖੇਤ ਦਾ ਰਕਬਾ", "Area unit":"ਰਕਬੇ ਦੀ ਇਕਾਈ", "Irrigation method":"ਸਿੰਚਾਈ ਦਾ ਤਰੀਕਾ", "Organic manure applied":"ਪਾਈ ਗਈ ਜੈਵਿਕ ਖਾਦ", "Select crop":"ਫ਼ਸਲ ਚੁਣੋ", "Select state":"ਰਾਜ ਚੁਣੋ", "Select district":"ਜ਼ਿਲ੍ਹਾ ਚੁਣੋ", "Enter district":"ਜ਼ਿਲ੍ਹਾ ਦਰਜ ਕਰੋ", "Select variety / type":"ਕਿਸਮ / ਪ੍ਰਕਾਰ ਚੁਣੋ", "Select current stage":"ਮੌਜੂਦਾ ਅਵਸਥਾ ਚੁਣੋ", "Select season":"ਮੌਸਮ ਚੁਣੋ", "Enter land area":"ਖੇਤ ਦਾ ਰਕਬਾ ਦਰਜ ਕਰੋ", "Acre":"ਏਕੜ", "Hectare":"ਹੈਕਟੇਅਰ", "Select irrigation":"ਸਿੰਚਾਈ ਚੁਣੋ", "Select if applied":"ਜੇ ਪਾਈ ਹੈ ਤਾਂ ਚੁਣੋ", "Previous crop":"ਪਿਛਲੀ ਫ਼ਸਲ", "Not known":"ਪਤਾ ਨਹੀਂ", "Don't know":"ਪਤਾ ਨਹੀਂ", "Yes":"ਹਾਂ", "No":"ਨਹੀਂ", "Did the wheat crop get its full phosphorus (DAP / SSP) dose?":"ਕੀ ਕਣਕ ਦੀ ਫ਼ਸਲ ਨੂੰ ਫਾਸਫੋਰਸ (DAP / SSP) ਦੀ ਪੂਰੀ ਸਿਫ਼ਾਰਸ਼ੀ ਮਾਤਰਾ ਮਿਲੀ ਸੀ?", "Soil test results":"ਮਿੱਟੀ ਜਾਂਚ ਦੇ ਨਤੀਜੇ", "Soil pH":"ਮਿੱਟੀ ਦਾ pH", "Nitrogen in soil":"ਮਿੱਟੀ ਵਿੱਚ ਨਾਈਟ੍ਰੋਜਨ", "Phosphorus in soil":"ਮਿੱਟੀ ਵਿੱਚ ਫਾਸਫੋਰਸ", "Potassium in soil":"ਮਿੱਟੀ ਵਿੱਚ ਪੋਟਾਸ਼ੀਅਮ", "Sulphur in soil":"ਮਿੱਟੀ ਵਿੱਚ ਗੰਧਕ", "If you have a soil test report, enter the values shown. Leave unknown details blank.":"ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਮਿੱਟੀ ਜਾਂਚ ਦੀ ਰਿਪੋਰਟ ਹੈ, ਤਾਂ ਉਸ ਵਿੱਚ ਦਿੱਤੇ ਮੁੱਲ ਭਰੋ। ਅਣਜਾਣ ਵੇਰਵੇ ਖਾਲੀ ਛੱਡੋ।", "Clear fields":"ਖਾਨੇ ਸਾਫ਼ ਕਰੋ", "Updating assessment...":"ਮੁਲਾਂਕਣ ਅੱਪਡੇਟ ਹੋ ਰਿਹਾ ਹੈ...", "Update recommendation":"ਸਿਫ਼ਾਰਸ਼ ਅੱਪਡੇਟ ਕਰੋ", "Get your soil tested":"ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਕਰਵਾਓ", "A soil test shows which nutrients your field needs and gives a more accurate recommendation.":"ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਨਾਲ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਖੇਤ ਨੂੰ ਕਿਹੜੇ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਲੋੜ ਹੈ ਅਤੇ ਵਧੇਰੇ ਸਹੀ ਸਿਫ਼ਾਰਸ਼ ਮਿਲਦੀ ਹੈ।", "Select soil test report":"ਮਿੱਟੀ ਜਾਂਚ ਰਿਪੋਰਟ ਚੁਣੋ", "Report selected":"ਰਿਪੋਰਟ ਚੁਣੀ ਗਈ", "Remove":"ਹਟਾਓ", "The report is not read automatically. Please type its values in the form above.":"ਰਿਪੋਰਟ ਆਪਣੇ ਆਪ ਨਹੀਂ ਪੜ੍ਹੀ ਜਾਂਦੀ। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਦੇ ਮੁੱਲ ਉੱਪਰ ਦਿੱਤੇ ਫਾਰਮ ਵਿੱਚ ਦਰਜ ਕਰੋ।", "Supported formats: PDF, JPG and PNG.":"ਸਹਾਇਕ ਫ਼ਾਈਲ ਫਾਰਮੈਟ: PDF, JPG ਅਤੇ PNG।", "Loading your farms...":"ਤੁਹਾਡੇ ਖੇਤ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...", "soil":"ਮਿੱਟੀ", "your crop":"ਤੁਹਾਡੀ ਫ਼ਸਲ", "Please select a farm first.":"ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਖੇਤ ਚੁਣੋ।", "Soil pH must be between 0 and 14.":"ਮਿੱਟੀ ਦਾ pH 0 ਤੋਂ 14 ਦੇ ਵਿਚਕਾਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।", "Farm area must be more than zero.":"ਖੇਤ ਦਾ ਰਕਬਾ ਸਿਫ਼ਰ ਤੋਂ ਵੱਧ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।", "Unable to load your farms. Please try again.":"ਤੁਹਾਡੇ ਖੇਤ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "Unable to load fertilizer advice for this farm.":"ਇਸ ਖੇਤ ਲਈ ਖਾਦ ਸਲਾਹ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ।", "Unable to refresh fertilizer advice.":"ਖਾਦ ਸਲਾਹ ਤਾਜ਼ਾ ਨਹੀਂ ਹੋ ਸਕੀ।", "Please select a PDF, JPG or PNG report.":"ਕਿਰਪਾ ਕਰਕੇ PDF, JPG ਜਾਂ PNG ਰਿਪੋਰਟ ਚੁਣੋ।", "This crop is not supported yet. Please contact your local agriculture officer.":"ਇਹ ਫ਼ਸਲ ਹਾਲੇ ਸਹਾਇਕ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਥਾਨਕ ਖੇਤੀਬਾੜੀ ਅਧਿਕਾਰੀ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
  "Andhra Pradesh":"ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼",
  "Arunachal Pradesh":"ਅਰੁਣਾਚਲ ਪ੍ਰਦੇਸ਼",
  "Assam":"ਅਸਾਮ",
  "Bihar":"ਬਿਹਾਰ",
  "Chhattisgarh":"ਛੱਤੀਸਗੜ੍ਹ",
  "Goa":"ਗੋਆ",
  "Gujarat":"ਗੁਜਰਾਤ",
  "Haryana":"ਹਰਿਆਣਾ",
  "Himachal Pradesh":"ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼",
  "Jharkhand":"ਝਾਰਖੰਡ",
  "Karnataka":"ਕਰਨਾਟਕ",
  "Kerala":"ਕੇਰਲ",
  "Madhya Pradesh":"ਮੱਧ ਪ੍ਰਦੇਸ਼",
  "Maharashtra":"ਮਹਾਰਾਸ਼ਟਰ",
  "Manipur":"ਮਣੀਪੁਰ",
  "Meghalaya":"ਮੇਘਾਲਿਆ",
  "Mizoram":"ਮਿਜ਼ੋਰਮ",
  "Nagaland":"ਨਾਗਾਲੈਂਡ",
  "Odisha":"ਓਡੀਸ਼ਾ",
  "Punjab":"ਪੰਜਾਬ",
  "Rajasthan":"ਰਾਜਸਥਾਨ",
  "Sikkim":"ਸਿੱਕਿਮ",
  "Tamil Nadu":"ਤਮਿਲਨਾਡੂ",
  "Telangana":"ਤੇਲੰਗਾਨਾ",
  "Tripura":"ਤ੍ਰਿਪੁਰਾ",
  "Uttar Pradesh":"ਉੱਤਰ ਪ੍ਰਦੇਸ਼",
  "Uttarakhand":"ਉੱਤਰਾਖੰਡ",
  "West Bengal":"ਪੱਛਮੀ ਬੰਗਾਲ",
  "Andaman and Nicobar Islands":"ਅੰਡਮਾਨ ਅਤੇ ਨਿਕੋਬਾਰ ਟਾਪੂ",
  "Chandigarh":"ਚੰਡੀਗੜ੍ਹ",
  "Dadra and Nagar Haveli and Daman and Diu":"ਦਾਦਰਾ ਅਤੇ ਨਗਰ ਹਵੇਲੀ ਅਤੇ ਦਮਨ ਅਤੇ ਦੀਵ",
  "Delhi":"ਦਿੱਲੀ",
  "Jammu and Kashmir":"ਜੰਮੂ ਅਤੇ ਕਸ਼ਮੀਰ",
  "Ladakh":"ਲੱਦਾਖ",
  "Lakshadweep":"ਲਕਸ਼ਦੀਪ",
  "Puducherry":"ਪੁਡੂਚੇਰੀ",
  "No product quantities provided.":"ਉਤਪਾਦਾਂ ਦੀ ਮਾਤਰਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।", "Not needed":"ਲੋੜ ਨਹੀਂ", "Only if soil test is low":"ਸਿਰਫ਼ ਮਿੱਟੀ ਜਾਂਚ ਵਿੱਚ ਘਾਟ ਹੋਣ ਤੇ", "Nitrogen":"ਨਾਈਟ੍ਰੋਜਨ", "Phosphorus":"ਫਾਸਫੋਰਸ", "Potassium":"ਪੋਟਾਸ਼ੀਅਮ",
  "Low":"ਘੱਟ", "Deficient":"ਘਾਟ", "Medium":"ਦਰਮਿਆਨਾ", "Adequate":"ਢੁੱਕਵਾਂ", "Sufficient":"ਕਾਫ਼ੀ", "High":"ਉੱਚਾ", "Very high":"ਬਹੁਤ ਉੱਚਾ", "Excess":"ਹੱਦ ਤੋਂ ਵੱਧ", "Apple":"ਸੇਬ", "Cassava":"ਕਸਾਵਾ", "Maize":"ਮੱਕੀ", "Potato":"ਆਲੂ", "Rice":"ਝੋਨਾ", "Sugarcane":"ਗੰਨਾ", "Tea":"ਚਾਹ", "Tomato":"ਟਮਾਟਰ", "Wheat":"ਕਣਕ", "General / not specified":"ਆਮ / ਨਿਰਧਾਰਤ ਨਹੀਂ", "General / standard":"ਆਮ / ਮਿਆਰੀ", "Hybrid":"ਹਾਈਬ੍ਰਿਡ", "High-yielding type":"ਵੱਧ ਝਾੜ ਵਾਲੀ ਕਿਸਮ", "Local / M-4 type":"ਸਥਾਨਕ / M-4 ਕਿਸਮ", "PAU Group A varieties":"PAU ਗਰੁੱਪ A ਕਿਸਮਾਂ", "PAU Group B varieties":"PAU ਗਰੁੱਪ B ਕਿਸਮਾਂ", "Basmati - 36 kg N group":"ਬਾਸਮਤੀ - 36 ਕਿਲੋ N ਗਰੁੱਪ", "Basmati - 54 kg N group":"ਬਾਸਮਤੀ - 54 ਕਿਲੋ N ਗਰੁੱਪ", "Irrigated":"ਸਿੰਚਾਈ ਵਾਲਾ", "Rainfed":"ਮੀਂਹ-ਆਧਾਰਿਤ", "Farmyard manure (FYM)":"ਰੂੜੀ ਦੀ ਖਾਦ (FYM)", "Pressmud":"ਪ੍ਰੈੱਸਮੱਡ", "Poultry manure":"ਮੁਰਗੀ ਖਾਦ", "Gobar gas slurry":"ਗੋਬਰ ਗੈਸ ਸਲਰੀ", "Green manure":"ਹਰੀ ਖਾਦ", "Summer moong residue":"ਗਰਮੀਆਂ ਦੀ ਮੂੰਗੀ ਦੀ ਰਹਿੰਦ-ਖੂੰਹਦ", "None / not applied":"ਕੋਈ ਨਹੀਂ / ਨਹੀਂ ਪਾਈ", "Kharif (summer)":"ਖਰੀਫ਼ (ਗਰਮੀਆਂ)", "Rabi (winter)":"ਰਬੀ (ਸਰਦੀਆਂ)", "Zaid (spring)":"ਜ਼ਾਇਦ (ਬਸੰਤ)", "Other":"ਹੋਰ", "Fallow / none":"ਖਾਲੀ / ਕੋਈ ਨਹੀਂ", "Dormant / winter":"ਸੁੱਤੀ ਅਵਸਥਾ / ਸਰਦੀ", "Before flowering":"ਫੁੱਲ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ", "Fruit set":"ਫਲ ਲੱਗਣਾ", "Fruit development":"ਫਲ ਦਾ ਵਿਕਾਸ", "After harvest":"ਕਟਾਈ ਤੋਂ ਬਾਅਦ", "Land preparation":"ਜ਼ਮੀਨ ਦੀ ਤਿਆਰੀ", "Planting":"ਬਿਜਾਈ / ਲਵਾਈ", "Establishment":"ਸਥਾਪਨਾ ਅਵਸਥਾ", "45-60 days after planting":"ਲਵਾਈ ਤੋਂ 45-60 ਦਿਨ ਬਾਅਦ", "Root bulking":"ਜੜ੍ਹਾਂ ਦਾ ਮੋਟਾ ਹੋਣਾ", "Maturity":"ਪੱਕਣ ਦੀ ਅਵਸਥਾ", "Sowing":"ਬਿਜਾਈ", "Early growth":"ਸ਼ੁਰੂਆਤੀ ਵਾਧਾ", "Knee-high":"ਗੋਡੇ ਜਿੰਨੀ ਉਚਾਈ", "Tasseling / flowering":"ਰੇਸ਼ਮ ਆਉਣਾ / ਫੁੱਲ ਪੈਣਾ", "Grain filling":"ਦਾਣਾ ਭਰਨਾ", "Emergence":"ਪੌਦੇ ਦਾ ਨਿਕਲਣਾ", "Earthing-up":"ਮਿੱਟੀ ਚੜ੍ਹਾਉਣਾ", "Tuber development":"ਗੰਢਾਂ ਦਾ ਵਿਕਾਸ", "Nursery":"ਪਨੀਰੀ", "Transplanting":"ਪਨੀਰੀ ਲਾਉਣਾ", "Direct seeding":"ਸਿੱਧੀ ਬਿਜਾਈ", "Early tillering":"ਸ਼ੁਰੂਆਤੀ ਮੁੰਜਰ ਨਿਕਲਣਾ", "Active tillering":"ਸਰਗਰਮ ਮੁੰਜਰ ਨਿਕਲਣਾ", "Panicle initiation":"ਬੱਲੀ ਬਣਨ ਦੀ ਸ਼ੁਰੂਆਤ", "Flowering":"ਫੁੱਲ ਪੈਣਾ", "Germination":"ਉਗਣਾ", "Grand growth":"ਤੇਜ਼ ਵਾਧਾ", "Ratoon establishment":"ਮੁੱਢੀ ਫ਼ਸਲ ਦੀ ਸਥਾਪਨਾ", "Young plant - year 1":"ਨਵਾਂ ਪੌਦਾ - ਪਹਿਲਾ ਸਾਲ", "Young plant - year 2":"ਨਵਾਂ ਪੌਦਾ - ਦੂਜਾ ਸਾਲ", "Young plant - year 3":"ਨਵਾਂ ਪੌਦਾ - ਤੀਜਾ ਸਾਲ", "Young plant - year 4+":"ਨਵਾਂ ਪੌਦਾ - ਚੌਥਾ ਸਾਲ ਅਤੇ ਅੱਗੇ", "Mature / pruned bush":"ਪੱਕੀ / ਛਾਂਟੀ ਹੋਈ ਝਾੜੀ", "30 days after planting":"ਲਵਾਈ ਤੋਂ 30 ਦਿਨ ਬਾਅਦ", "Harvesting":"ਕਟਾਈ",
  'Enter what you know. Leave fields blank if you do not have the information.': 'ਜੋ ਜਾਣਕਾਰੀ ਤੁਹਾਨੂੰ ਪਤਾ ਹੈ, ਉਹ ਭਰੋ। ਜਿਨ੍ਹਾਂ ਵੇਰਵਿਆਂ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਹੈ, ਉਹ ਖਾਲੀ ਛੱਡੋ।',
  'Apply the basal phosphorus source at sowing.': 'ਬਿਜਾਈ ਸਮੇਂ ਫਾਸਫੋਰਸ ਵਾਲੀ ਮੁੱਢਲੀ ਖਾਦ ਪਾਓ।',
  'Use the PAU wheat nitrogen schedule, with the first irrigation around crown-root initiation; adjust timing for sowing date and field conditions.':
'ਪੀ.ਏ.ਯੂ. ਦੀ ਕਣਕ ਲਈ ਨਾਈਟ੍ਰੋਜਨ ਸਮਾਂ-ਸਾਰਣੀ ਅਪਣਾਓ। ਪਹਿਲੀ ਸਿੰਚਾਈ ਮੁੱਢਲੀਆਂ ਜੜ੍ਹਾਂ ਬਣਨ ਦੀ ਅਵਸਥਾ ਦੇ ਨੇੜੇ ਕਰੋ; ਬਿਜਾਈ ਦੀ ਮਿਤੀ ਅਤੇ ਖੇਤ ਦੀਆਂ ਹਾਲਤਾਂ ਅਨੁਸਾਰ ਸਮਾਂ ਬਦਲੋ।',

  "Use the PAU LCC guidance at the second irrigation where applicable; LCC thresholds and doses are included in LCC['wheat'].":

  "ਜਿੱਥੇ ਲਾਗੂ ਹੋਵੇ, ਦੂਜੀ ਸਿੰਚਾਈ ਸਮੇਂ ਪੀ.ਏ.ਯੂ. ਦੇ ਐੱਲ.ਸੀ.ਸੀ. ਨਿਰਦੇਸ਼ਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ। ਐੱਲ.ਸੀ.ਸੀ. ਦੀਆਂ ਹੱਦਾਂ ਅਤੇ ਮਾਤਰਾਵਾਂ ਕਣਕ ਲਈ ਨਿਰਧਾਰਤ ਸਾਰਣੀ ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਨ।",
  'PAU Punjab recommendation.': 'ਇਹ ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ (PAU), ਪੰਜਾਬ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਹੈ।',
  'DAP and SSP are alternative phosphorus sources, not cumulative.': 'ਡੀ.ਏ.ਪੀ ਅਤੇ ਐੱਸ.ਐੱਸ.ਪੀ ਫਾਸਫੋਰਸ ਦੇ ਬਦਲਵੇਂ ਸਰੋਤ ਹਨ; ਦੋਵਾਂ ਦੀ ਮਾਤਰਾ ਜੋੜ ਕੇ ਨਾ ਪਾਓ।',
  'Deduct DAP nitrogen credit from urea when DAP is used.': 'ਡੀ.ਏ.ਪੀ ਵਰਤਣ ਸਮੇਂ ਇਸ ਤੋਂ ਮਿਲਣ ਵਾਲੀ ਨਾਈਟ੍ਰੋਜਨ ਦੀ ਮਾਤਰਾ ਯੂਰੀਆ ਦੀ ਮਾਤਰਾ ਵਿੱਚੋਂ ਘਟਾਓ।',
  'Urea': 'ਯੂਰੀਆ',
  'Urea fertilizer': 'ਯੂਰੀਆ',
  'DAP': 'ਡੀ.ਏ.ਪੀ',
  'Dap': 'ਡੀ.ਏ.ਪੀ',
  'SSP': 'ਐੱਸ.ਐੱਸ.ਪੀ',
  'Ssp': 'ਐੱਸ.ਐੱਸ.ਪੀ',
  'MOP': 'ਐੱਮ.ਓ.ਪੀ',
  'Mop': 'ਐੱਮ.ਓ.ਪੀ',
 
  'Use my saved crop:': 'ਮੇਰੀ ਸੰਭਾਲੀ ਹੋਈ ਫ਼ਸਲ ਵਰਤੋ:',
  'My farm': 'ਮੇਰਾ ਖੇਤ',
 
  'Crown root initiation': 'ਮੁੱਢਲੀਆਂ ਜੜ੍ਹਾਂ ਬਣਨ ਦੀ ਅਵਸਥਾ',
  'Tillering': 'ਟਿਲਰ ਨਿਕਲਣ ਦੀ ਅਵਸਥਾ',
  'Jointing': 'ਤਣੇ ਦੀਆਂ ਗੰਢਾਂ ਬਣਨ ਦੀ ਅਵਸਥਾ',
  'Booting': 'ਬੱਲੀਆਂ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਅਵਸਥਾ',
  
  'PAU wheat nitrogen schedule': 'PAU ਦੀ ਕਣਕ ਲਈ ਨਾਈਟ੍ਰੋਜਨ ਸਮਾਂ-ਸਾਰਣੀ',
    
  "Loam": "ਦੋਮਟ",
  "Loamy": "ਦੋਮਟ",
  "Sandy": "ਰੇਤਲੀ",
  "Clay": "ਚੀਕਣੀ",
  "Clayey": "ਚੀਕਣੀ",
  "Silty": "ਗਾਰ ਵਾਲੀ",
  "Silt": "ਗਾਰ ਵਾਲੀ",
  "Sandy loam": "ਰੇਤਲੀ ਦੋਮਟ",
  "Clay loam": "ਚੀਕਣੀ ਦੋਮਟ",
  "Silty loam": "ਗਾਰ ਵਾਲੀ ਦੋਮਟ",
  "Loamy sand": "ਦੋਮਟ ਰੇਤਲੀ",
  "Black soil": "ਕਾਲੀ ਮਿੱਟੀ",
  "Red soil": "ਲਾਲ ਮਿੱਟੀ",
  "Alluvial soil": "ਜਲੋੜ ਮਿੱਟੀ",
  "Laterite soil": "ਲੈਟਰਾਈਟ ਮਿੱਟੀ",
  "PAU": "ਪੀ.ਏ.ਯੂ.",
  "LCC": "ਐੱਲ.ਸੀ.ਸੀ.",
 
};

const DYNAMIC: Record<string, [string,string]> = {
  "Organic carbon is low. Consider suitable organic matter and account for its nutrient contribution.":["जैविक कार्बन कम है। उपयुक्त जैविक पदार्थ डालने पर विचार करें और उससे मिलने वाले पोषक तत्वों को कुल मात्रा में शामिल करें।","ਜੈਵਿਕ ਕਾਰਬਨ ਘੱਟ ਹੈ। ਢੁੱਕਵਾਂ ਜੈਵਿਕ ਪਦਾਰਥ ਪਾਉਣ ਬਾਰੇ ਸੋਚੋ ਅਤੇ ਇਸ ਤੋਂ ਮਿਲਣ ਵਾਲੇ ਪੋਸ਼ਕ ਤੱਤਾਂ ਨੂੰ ਕੁੱਲ ਮਾਤਰਾ ਵਿੱਚ ਗਿਣੋ।"],
  "Soil is acidic. Check crop suitability and obtain a soil-test-based amendment recommendation.":["मिट्टी अम्लीय है। फसल की उपयुक्तता जाँचें और मिट्टी परीक्षण के आधार पर सुधार की सलाह लें।","ਮਿੱਟੀ ਤੇਜ਼ਾਬੀ ਹੈ। ਫ਼ਸਲ ਦੀ ਉਚਿਤਤਾ ਜਾਂਚੋ ਅਤੇ ਮਿੱਟੀ ਟੈਸਟ ਅਨੁਸਾਰ ਸੁਧਾਰ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਲਵੋ।"],
  "Soil is alkaline. Check nutrient availability and possible sodicity.":["मिट्टी क्षारीय है। पोषक तत्वों की उपलब्धता और संभावित सोडिसिटी की जाँच करें।","ਮਿੱਟੀ ਖਾਰੀ ਹੈ। ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਉਪਲਬਧਤਾ ਅਤੇ ਸੰਭਾਵਿਤ ਸੋਡਿਸਿਟੀ ਦੀ ਜਾਂਚ ਕਰੋ।"],
  "PAU: omit phosphorus to rice following wheat that received its recommended phosphorus dose.":["PAU: यदि पिछली गेहूँ की फसल को फॉस्फोरस की अनुशंसित मात्रा मिली थी, तो उसके बाद धान में फॉस्फोरस न डालें।","PAU: ਜੇ ਪਿਛਲੀ ਕਣਕ ਦੀ ਫ਼ਸਲ ਨੂੰ ਫਾਸਫੋਰਸ ਦੀ ਸਿਫ਼ਾਰਸ਼ੀ ਮਾਤਰਾ ਮਿਲੀ ਸੀ, ਤਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਝੋਨੇ ਵਿੱਚ ਫਾਸਫੋਰਸ ਨਾ ਪਾਓ।"],
  "Account for nutrients supplied by FYM, compost, pressmud, green manure and other organic amendments before finalizing mineral fertilizer quantities.":["खनिज उर्वरक की मात्रा तय करने से पहले FYM, कम्पोस्ट, प्रेसमड, हरी खाद और अन्य जैविक पदार्थों से मिलने वाले पोषक तत्वों को ध्यान में रखें।","ਖਣਿਜ ਖਾਦ ਦੀ ਮਾਤਰਾ ਤੈਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਰੂੜੀ, ਕੰਪੋਸਟ, ਪ੍ਰੈੱਸਮੱਡ, ਹਰੀ ਖਾਦ ਅਤੇ ਹੋਰ ਜੈਵਿਕ ਪਦਾਰਥਾਂ ਤੋਂ ਮਿਲਣ ਵਾਲੇ ਪੋਸ਼ਕ ਤੱਤ ਗਿਣੋ।"],
  "Deduct nutrients already applied during this crop cycle before deciding any additional application.":["अतिरिक्त उर्वरक डालने का निर्णय लेने से पहले इस फसल चक्र में पहले से डाले गए पोषक तत्वों की मात्रा घटाएँ।","ਵਾਧੂ ਖਾਦ ਪਾਉਣ ਦਾ ਫ਼ੈਸਲਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇਸ ਫ਼ਸਲੀ ਚੱਕਰ ਵਿੱਚ ਪਹਿਲਾਂ ਪਾਏ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਮਾਤਰਾ ਘਟਾਓ।"],
  "Rain is expected. Review fertilizer timing to reduce runoff, leaching and nutrient loss.":["बारिश की संभावना है। बहाव, रिसाव और पोषक तत्वों की हानि कम करने के लिए उर्वरक डालने का समय दोबारा जाँचें।","ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ। ਖਾਦ ਦੇ ਵਹਾਅ, ਰਿਸਾਅ ਅਤੇ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੇ ਨੁਕਸਾਨ ਨੂੰ ਘਟਾਉਣ ਲਈ ਖਾਦ ਪਾਉਣ ਦਾ ਸਮਾਂ ਮੁੜ ਜਾਂਚੋ।"],
  "Wind may increase spray drift. Avoid pesticide spraying until conditions are suitable.":["तेज़ हवा से छिड़काव का घोल बह सकता है। परिस्थितियाँ अनुकूल होने तक कीटनाशक का छिड़काव न करें।","ਹਵਾ ਕਾਰਨ ਛਿੜਕਾਅ ਦੂਰ ਤੱਕ ਉੱਡ ਸਕਦਾ ਹੈ। ਹਾਲਾਤ ਢੁੱਕਵੇਂ ਹੋਣ ਤੱਕ ਕੀਟਨਾਸ਼ਕ ਦਾ ਛਿੜਕਾਅ ਨਾ ਕਰੋ।"],
  "Extreme heat is reported. Avoid unnecessary foliar applications and follow crop-specific guidance.":["अत्यधिक गर्मी की सूचना है। पत्तियों पर अनावश्यक छिड़काव न करें और फसल-विशिष्ट सलाह का पालन करें।","ਬਹੁਤ ਜ਼ਿਆਦਾ ਗਰਮੀ ਹੈ। ਪੱਤਿਆਂ 'ਤੇ ਬੇਲੋੜਾ ਛਿੜਕਾਅ ਨਾ ਕਰੋ ਅਤੇ ਫ਼ਸਲ ਅਨੁਸਾਰ ਸਲਾਹ ਮੰਨੋ।"],
  "Water stress is reported. Confirm crop water status before applying fertilizers or foliar nutrients.":["पानी की कमी की स्थिति बताई गई है। उर्वरक या पत्तियों पर पोषक तत्व डालने से पहले फसल में पानी की स्थिति जाँचें।","ਪਾਣੀ ਦੀ ਕਮੀ ਦੀ ਸਥਿਤੀ ਦੱਸੀ ਗਈ ਹੈ। ਖਾਦ ਜਾਂ ਪੱਤਿਆਂ ਰਾਹੀਂ ਪੋਸ਼ਕ ਤੱਤ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ਸਲ ਵਿੱਚ ਪਾਣੀ ਦੀ ਹਾਲਤ ਜਾਂਚੋ।"],
  "Check farmer-reported symptoms against nutrient deficiency, water stress, disease, pests and herbicide injury before choosing an intervention.":["कोई उपाय चुनने से पहले किसान द्वारा बताए लक्षणों की तुलना पोषक तत्वों की कमी, पानी के तनाव, रोग, कीट और खरपतवारनाशी से हुई क्षति से करें।","ਕੋਈ ਕਦਮ ਚੁੱਕਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸਾਨ ਵੱਲੋਂ ਦੱਸੇ ਲੱਛਣਾਂ ਦੀ ਤੁਲਨਾ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਘਾਟ, ਪਾਣੀ ਦੇ ਤਣਾਅ, ਬਿਮਾਰੀ, ਕੀੜਿਆਂ ਅਤੇ ਨਦੀਨਨਾਸ਼ਕ ਦੇ ਨੁਕਸਾਨ ਨਾਲ ਕਰੋ।"],
  "No soil-test information was supplied. The recommendation is a source-based baseline and has not been adjusted to this field's soil.":["मिट्टी परीक्षण की जानकारी नहीं दी गई। यह स्रोत-आधारित प्रारंभिक सिफ़ारिश है और इसे इस खेत की मिट्टी के अनुसार समायोजित नहीं किया गया है।","ਮਿੱਟੀ ਜਾਂਚ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ। ਇਹ ਸਰੋਤ-ਆਧਾਰਿਤ ਮੁੱਢਲੀ ਸਿਫ਼ਾਰਸ਼ ਹੈ ਅਤੇ ਇਸ ਖੇਤ ਦੀ ਮਿੱਟੀ ਅਨੁਸਾਰ ਨਹੀਂ ਬਦਲੀ ਗਈ।"],
  "No pesticide product or dose is prescribed by the fertilizer engine. Confirm disease or pest diagnosis and use the separate plant-protection module and registered product label.":["उर्वरक इंजन किसी कीटनाशक उत्पाद या उसकी मात्रा की सिफ़ारिश नहीं करता। रोग या कीट की पुष्टि करें और अलग पौध-सुरक्षा मॉड्यूल तथा पंजीकृत उत्पाद के लेबल का पालन करें।","ਖਾਦ ਇੰਜਣ ਕਿਸੇ ਕੀਟਨਾਸ਼ਕ ਉਤਪਾਦ ਜਾਂ ਉਸ ਦੀ ਮਾਤਰਾ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਨਹੀਂ ਕਰਦਾ। ਬਿਮਾਰੀ ਜਾਂ ਕੀੜੇ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ ਅਤੇ ਵੱਖਰੇ ਪੌਧਾ-ਸੁਰੱਖਿਆ ਮੋਡੀਊਲ ਅਤੇ ਰਜਿਸਟਰਡ ਉਤਪਾਦ ਦੇ ਲੇਬਲ ਦੀ ਪਾਲਣਾ ਕਰੋ।"]
};


const ENGINE: Record<string, [string, string]> = {
"Crop growth stage (recommended for timing advice)": ["फसल की विकास अवस्था (समय संबंधी सलाह के लिए अनुशंसित)", "ਫ਼ਸਲ ਦੀ ਵਿਕਾਸ ਅਵਸਥਾ (ਸਮੇਂ ਸੰਬੰਧੀ ਸਲਾਹ ਲਈ ਸਿਫ਼ਾਰਸ਼ੀ)"],
"Crop variety/type (optional; improves rule matching)": ["फसल की किस्म/प्रकार (वैकल्पिक; नियमों का सही मिलान करने में सहायक)", "ਫ਼ਸਲ ਦੀ ਕਿਸਮ/ਪ੍ਰਕਾਰ (ਵਿਕਲਪਿਕ; ਨਿਯਮਾਂ ਨਾਲ ਸਹੀ ਮੇਲ ਵਿੱਚ ਮਦਦਗਾਰ)"],
"Farm state (optional; helps select locally applicable guidance)": ["खेत का राज्य (वैकल्पिक; स्थानीय रूप से लागू सलाह चुनने में सहायक)", "ਖੇਤ ਦਾ ਰਾਜ (ਵਿਕਲਪਿਕ; ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਲਾਗੂ ਸਲਾਹ ਚੁਣਨ ਵਿੱਚ ਮਦਦਗਾਰ)"],
"Farm district (optional; helps select locally applicable guidance)": ["खेत का ज़िला (वैकल्पिक; स्थानीय रूप से लागू सलाह चुनने में सहायक)", "ਖੇਤ ਦਾ ਜ਼ਿਲ੍ਹਾ (ਵਿਕਲਪਿਕ; ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਲਾਗੂ ਸਲਾਹ ਚੁਣਨ ਵਿੱਚ ਮਦਦਗਾਰ)"],
"Land size is missing or invalid; per-farm totals cannot be calculated.": ["खेत का क्षेत्रफल उपलब्ध नहीं है या अमान्य है; पूरे खेत की कुल मात्रा की गणना नहीं की जा सकती।", "ਖੇਤ ਦਾ ਰਕਬਾ ਗੁੰਮ ਜਾਂ ਗਲਤ ਹੈ; ਪੂਰੇ ਖੇਤ ਦੀ ਕੁੱਲ ਮਾਤਰਾ ਨਹੀਂ ਗਿਣੀ ਜਾ ਸਕਦੀ।"],
"Invalid soil pH value; pH-based rules were not applied.": ["मिट्टी का pH मान अमान्य है; pH-आधारित नियम लागू नहीं किए गए।", "ਮਿੱਟੀ ਦਾ pH ਮੁੱਲ ਗਲਤ ਹੈ; pH-ਆਧਾਰਿਤ ਨਿਯਮ ਲਾਗੂ ਨਹੀਂ ਕੀਤੇ ਗਏ।"],
"Invalid soil EC value; salinity rules were not applied.": ["मिट्टी का EC मान अमान्य है; लवणता संबंधी नियम लागू नहीं किए गए।", "ਮਿੱਟੀ ਦਾ EC ਮੁੱਲ ਗਲਤ ਹੈ; ਖਾਰਾਪਣ ਸੰਬੰਧੀ ਨਿਯਮ ਲਾਗੂ ਨਹੀਂ ਕੀਤੇ ਗਏ।"],
"Invalid organic carbon value; organic-carbon adjustment was not applied.": ["जैविक कार्बन का मान अमान्य है; जैविक कार्बन के आधार पर समायोजन नहीं किया गया।", "ਜੈਵਿਕ ਕਾਰਬਨ ਦਾ ਮੁੱਲ ਗਲਤ ਹੈ; ਜੈਵਿਕ ਕਾਰਬਨ ਅਨੁਸਾਰ ਸੋਧ ਲਾਗੂ ਨਹੀਂ ਕੀਤੀ ਗਈ।"],
"Soil pH is above 9.3. PAU indicates a 25% nitrogen adjustment in the cited context; confirm local suitability and salinity/sodicity before applying.": ["मिट्टी का pH 9.3 से अधिक है। उद्धृत संदर्भ में PAU ने नाइट्रोजन में 25% समायोजन बताया है; इसे लागू करने से पहले स्थानीय उपयुक्तता तथा लवणता/सोडिसिटी की पुष्टि करें।", "ਮਿੱਟੀ ਦਾ pH 9.3 ਤੋਂ ਵੱਧ ਹੈ। ਦਿੱਤੇ ਸੰਦਰਭ ਵਿੱਚ PAU ਨੇ ਨਾਈਟ੍ਰੋਜਨ ਵਿੱਚ 25% ਸੋਧ ਦੱਸੀ ਹੈ; ਲਾਗੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਥਾਨਕ ਉਚਿਤਤਾ ਅਤੇ ਖਾਰਾਪਣ/ਸੋਡਿਸਿਟੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"],
"Soil EC is above the PAU threshold of 0.8 in the supplied rule table. Confirm EC units/method and local interpretation before applying the 25% nitrogen adjustment.": ["ਦਿੱਤੀ ਨਿਯਮ ਸਾਰਣੀ ਵਿੱਚ ਮਿੱਟੀ ਦਾ EC, PAU ਦੀ 0.8 ਸੀਮਾ ਤੋਂ ਵੱਧ ਹੈ। ਨਾਈਟ੍ਰੋਜਨ ਵਿੱਚ 25% ਸਮਾਯੋਜਨ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ EC ਦੀ ਇਕਾਈ/ਵਿਧੀ ਅਤੇ ਸਥਾਨਕ ਵਿਆਖਿਆ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।", "ਦਿੱਤੀ ਨਿਯਮ ਸਾਰਣੀ ਵਿੱਚ ਮਿੱਟੀ ਦਾ EC, PAU ਦੀ 0.8 ਸੀਮਾ ਤੋਂ ਵੱਧ ਹੈ। ਨਾਈਟ੍ਰੋਜਨ ਵਿੱਚ 25% ਸੋਧ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ EC ਦੀ ਇਕਾਈ/ਵਿਧੀ ਅਤੇ ਸਥਾਨਕ ਵਿਆਖਿਆ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"],
"Disease model confidence is missing or invalid. Confirm the diagnosis in the field.": ["रोग पहचान मॉडल का confidence उपलब्ध नहीं है या अमान्य है। खेत में रोग की पुष्टि करें।", "ਬਿਮਾਰੀ ਪਛਾਣ ਮਾਡਲ ਦਾ confidence ਗੁੰਮ ਜਾਂ ਗਲਤ ਹੈ। ਖੇਤ ਵਿੱਚ ਬਿਮਾਰੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"],
"Disease model confidence is below 80%. Obtain field confirmation before treatment.": ["रोग पहचान मॉडल का confidence 80% से कम है। उपचार से पहले खेत में पुष्टि करें।", "ਬਿਮਾਰੀ ਪਛਾਣ ਮਾਡਲ ਦਾ confidence 80% ਤੋਂ ਘੱਟ ਹੈ। ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਖੇਤ ਵਿੱਚ ਪੁਸ਼ਟੀ ਕਰੋ।"],
"Zinc is reported low, but a categorical status cannot confirm the PAU numeric soil threshold. Obtain the actual soil Zn result before selecting a rate.": ["जिंक का स्तर कम बताया गया है, लेकिन केवल श्रेणी से PAU की संख्यात्मक मिट्टी सीमा की पुष्टि नहीं होती। मात्रा चुनने से पहले मिट्टी में Zn का वास्तविक मान प्राप्त करें।", "ਜ਼ਿੰਕ ਦਾ ਪੱਧਰ ਘੱਟ ਦੱਸਿਆ ਗਿਆ ਹੈ, ਪਰ ਸਿਰਫ਼ ਸ਼੍ਰੇਣੀ ਨਾਲ PAU ਦੀ ਅੰਕੀ ਮਿੱਟੀ ਸੀਮਾ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੁੰਦੀ। ਮਾਤਰਾ ਚੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਮਿੱਟੀ ਵਿੱਚ Zn ਦਾ ਅਸਲ ਮੁੱਲ ਲਵੋ।"],
"PAU general dose for medium-fertility soil. Prefer the soil-test table when suitable laboratory results are available.": ["मध्यम उर्वरता वाली मिट्टी के लिए PAU की सामान्य मात्रा। उपयुक्त प्रयोगशाला परिणाम उपलब्ध हों तो मिट्टी-जाँच वाली सारणी को प्राथमिकता दें।", "ਦਰਮਿਆਨੀ ਉਪਜਾਊ ਮਿੱਟੀ ਲਈ PAU ਦੀ ਆਮ ਮਾਤਰਾ। ਢੁੱਕਵੇਂ ਲੈਬ ਨਤੀਜੇ ਹੋਣ ਤਾਂ ਮਿੱਟੀ-ਜਾਂਚ ਵਾਲੀ ਸਾਰਣੀ ਨੂੰ ਤਰਜੀਹ ਦਿਓ।"],
"PAU maize rate selected for the recognized variety group. Potassium product is included only when the soil report indicates deficiency.": ["ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਕਿਸਮ ਸਮੂਹ ਲਈ PAU ਦੀ ਮੱਕੀ ਦਰ ਚੁਣੀ ਗਈ ਹੈ। ਪੋਟਾਸ਼ੀਅਮ ਉਤਪਾਦ ਸਿਰਫ਼ ਉਦੋਂ ਸ਼ਾਮਲ ਹੈ ਜਦੋਂ ਮਿੱਟੀ ਰਿਪੋਰਟ ਵਿੱਚ ਘਾਟ ਦਰਸਾਈ ਗਈ ਹੋਵੇ।", "ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਕਿਸਮ ਗਰੁੱਪ ਲਈ PAU ਦੀ ਮੱਕੀ ਦਰ ਚੁਣੀ ਗਈ ਹੈ। ਪੋਟਾਸ਼ੀਅਮ ਉਤਪਾਦ ਸਿਰਫ਼ ਉਦੋਂ ਸ਼ਾਮਲ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਮਿੱਟੀ ਰਿਪੋਰਟ ਵਿੱਚ ਘਾਟ ਹੋਵੇ।"],
"PAU sugarcane recommendation selected for plant or ratoon crop. Apply nutrients in stages and use soil-test information for phosphorus and potassium.": ["गन्ने की मुख्य या पेड़ी फसल के लिए PAU की सिफ़ारिश चुनी गई है। पोषक तत्व चरणों में डालें और फॉस्फोरस व पोटैशियम के लिए मिट्टी-जाँच की जानकारी का उपयोग करें।", "ਗੰਨੇ ਦੀ ਮੁੱਢਲੀ ਜਾਂ ਮੁੱਢੀ ਫ਼ਸਲ ਲਈ PAU ਦੀ ਸਿਫ਼ਾਰਸ਼ ਚੁਣੀ ਗਈ ਹੈ। ਪੋਸ਼ਕ ਤੱਤ ਪੜਾਅਵਾਰ ਪਾਓ ਅਤੇ ਫਾਸਫੋਰਸ ਤੇ ਪੋਟਾਸ਼ੀਅਮ ਲਈ ਮਿੱਟੀ ਜਾਂਚ ਦੀ ਜਾਣਕਾਰੀ ਵਰਤੋ।"],
"The available source gives an example for mature trees over 10 years. It is not suitable as a universal orchard rate or for young trees.": ["ਉਪਲਬਧ ਸਰੋਤ 10 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਵਾਲੇ ਪੱਕੇ ਰੁੱਖਾਂ ਦੀ ਉਦਾਹਰਨ ਦਿੰਦਾ ਹੈ। ਇਹ ਹਰ ਬਾਗ਼ ਜਾਂ ਛੋਟੇ ਰੁੱਖਾਂ ਲਈ ਸਾਰਵਭੌਮ ਦਰ ਨਹੀਂ ਹੈ।", "ਉਪਲਬਧ ਸਰੋਤ 10 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਵਾਲੇ ਪੱਕੇ ਰੁੱਖਾਂ ਦੀ ਉਦਾਹਰਨ ਦਿੰਦਾ ਹੈ। ਇਹ ਹਰ ਬਾਗ਼ ਜਾਂ ਛੋਟੇ ਰੁੱਖਾਂ ਲਈ ਆਮ ਦਰ ਨਹੀਂ ਹੈ।"],
};

export function translateFertilizerText(input: string, language: FertilizerLanguage = "en"): string {
  if (!input || language === "en") return input;
  const dict = language === "hi" ? HI : PA;
  if (dict[input]) return dict[input];

// Match labels regardless of case, underscores, or extra spaces.
const normalizedInput = input
  .replace(/_/g, " ")
  .replace(/\s+/g, " ")
  .trim()
  .toLowerCase();

const matchedKey = Object.keys(dict).find(
  (key) =>
    key.replace(/_/g, " ").replace(/\s+/g, " ").trim().toLowerCase() ===
    normalizedInput
);

if (matchedKey) return dict[matchedKey];
  if (DYNAMIC[input]) return DYNAMIC[input][language === "hi" ? 0 : 1];
  if (ENGINE[input]) return ENGINE[input][language === "hi" ? 0 : 1];
  let m = input.match(/^Soil report indicates (low|very high) (.+)\. (.+)$/i);
  if (m) return language === "hi" ? `मिट्टी की रिपोर्ट में ${m[2]} का स्तर ${m[1] === "low" ? "कम" : "बहुत अधिक"} है। ${m[3] === "Apply a crop-specific soil-test recommendation where available" ? "जहाँ उपलब्ध हो, फसल-विशिष्ट मिट्टी परीक्षण आधारित सिफ़ारिश लागू करें।" : "विशेषज्ञ की सलाह लें।"}` : `ਮਿੱਟੀ ਦੀ ਰਿਪੋਰਟ ਵਿੱਚ ${m[2]} ਦਾ ਪੱਧਰ ${m[1] === "low" ? "ਘੱਟ" : "ਬਹੁਤ ਉੱਚਾ"} ਹੈ। ${m[3] === "Apply a crop-specific soil-test recommendation where available" ? "ਜਿੱਥੇ ਉਪਲਬਧ ਹੋਵੇ, ਫ਼ਸਲ-ਵਿਸ਼ੇਸ਼ ਮਿੱਟੀ ਜਾਂਚ ਸਿਫ਼ਾਰਸ਼ ਲਾਗੂ ਕਰੋ।" : "ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਲਵੋ।"}`;
  m = input.match(/^Possible disease detected: (.+)\. Confirm symptoms and diagnosis before treatment\.$/);
  if (m) return language === "hi" ? `संभावित रोग का पता चला: ${m[1]}। उपचार से पहले लक्षणों और निदान की पुष्टि करें।` : `ਸੰਭਾਵਿਤ ਬਿਮਾਰੀ ਦਾ ਪਤਾ ਲੱਗਿਆ: ${m[1]}। ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਲੱਛਣਾਂ ਅਤੇ ਨਿਦਾਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।`;
  m = input.match(/^Possible pest detected: (.+)\. Verify pest identity, population and economic threshold before treatment\.$/);
  if (m) return language === "hi" ? `संभावित कीट का पता चला: ${m[1]}। उपचार से पहले कीट की पहचान, संख्या और आर्थिक क्षति स्तर की पुष्टि करें।` : `ਸੰਭਾਵਿਤ ਕੀੜੇ ਦਾ ਪਤਾ ਲੱਗਿਆ: ${m[1]}। ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਕੀੜੇ ਦੀ ਪਛਾਣ, ਗਿਣਤੀ ਅਤੇ ਆਰਥਿਕ ਨੁਕਸਾਨ ਪੱਧਰ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।`;
  m = input.match(/^Unsupported land unit '(.+)'\. Farm totals were not calculated\.$/);
  if (m) return language === "hi" ? `असमर्थित क्षेत्रफल इकाई '${m[1]}'। खेत का कुल हिसाब नहीं किया गया।` : `ਗੈਰ-ਸਹਾਇਕ ਰਕਬਾ ਇਕਾਈ '${m[1]}'। ਖੇਤ ਦਾ ਕੁੱਲ ਹਿਸਾਬ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।`;
  m = input.match(/^These rates follow Punjab Agricultural University \(PAU\) guidance for Punjab\. They may not suit (.+)\.$/);
  if (m) return language === "hi" ? `ये दरें पंजाब के लिए पंजाब कृषि विश्वविद्यालय (PAU) की सलाह पर आधारित हैं। ये ${m[1]} के लिए उपयुक्त न भी हों।` : `ਇਹ ਦਰਾਂ ਪੰਜਾਬ ਲਈ ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ (PAU) ਦੀ ਸਲਾਹ ਅਨੁਸਾਰ ਹਨ। ਇਹ ${m[1]} ਲਈ ਢੁੱਕਵੀਆਂ ਨਾ ਵੀ ਹੋਣ।`;
  if (/^Area in hectares was converted to acres/.test(input)) return language === "hi" ? "हेक्टेयर में दिए क्षेत्रफल को एकड़ में बदला गया (1 हेक्टेयर = 2.47 एकड़)।" : "ਹੈਕਟੇਅਰ ਵਿੱਚ ਦਿੱਤੇ ਰਕਬੇ ਨੂੰ ਏਕੜ ਵਿੱਚ ਬਦਲਿਆ ਗਿਆ (1 ਹੈਕਟੇਅਰ = 2.47 ਏਕੜ)।";
  return input;
}

export function formatLocalizedNumber(value: number, language: FertilizerLanguage = "en"): string {
  const locale = language === "hi" ? "hi-IN" : language === "pa" ? "pa-IN" : "en-IN";
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);
}
