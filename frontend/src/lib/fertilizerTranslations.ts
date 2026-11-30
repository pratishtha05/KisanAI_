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
  "Amritsar": "अमृतसर",
  "Barnala": "बरनाला",
  "Bathinda": "बठिंडा",
  "Faridkot": "फरीदकोट",
  "Fatehgarh Sahib": "फतेहगढ़ साहिब",
  "Fazilka": "फाजिल्का",
  "Ferozepur": "फिरोजपुर",
  "Gurdaspur": "गुरदासपुर",
  "Hoshiarpur": "होशियारपुर",
  "Jalandhar": "जालंधर",
  "Kapurthala": "कपूरथला",
  "Ludhiana": "लुधियाना",
  "Malerkotla": "मलेरकोटला",
  "Mansa": "मानसा",
  "Moga": "मोगा",
  "Mohali (SAS Nagar)": "मोहाली (एसएएस नगर)",
  "Pathankot": "पठानकोट",
  "Patiala": "पटियाला",
  "Rupnagar": "रूपनगर",
  "Sangrur": "संगरूर",
  "Shahid Bhagat Singh Nagar": "शहीद भगत सिंह नगर",
  "Sri Muktsar Sahib": "श्री मुक्तसर साहिब",
  "Tarn Taran": "तरन तारन",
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
  
   // Add inside HI
  "Punjab Agricultural University, Ludhiana": "पंजाब कृषि विश्वविद्यालय, लुधियाना",
  "Indian Council of Agricultural Research": "भारतीय कृषि अनुसंधान परिषद",
  "ICAR-Central Tuber Crops Research Institute": "आईसीएआर-केंद्रीय कंद फसल अनुसंधान संस्थान",
  "Kerala Agricultural University": "केरल कृषि विश्वविद्यालय",
  "Tamil Nadu Agricultural University": "तमिलनाडु कृषि विश्वविद्यालय",
  "Punjab Agricultural University (PAU)": "पंजाब कृषि विश्वविद्यालय (PAU)",
  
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
  // Add inside PA
  "Punjab Agricultural University, Ludhiana": "ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ, ਲੁਧਿਆਣਾ",
  "Indian Council of Agricultural Research": "ਭਾਰਤੀ ਖੇਤੀਬਾੜੀ ਖੋਜ ਪਰਿਸ਼ਦ",
  "ICAR-Central Tuber Crops Research Institute": "ਆਈਸੀਏਆਰ-ਕੇਂਦਰੀ ਕੰਦ ਫਸਲ ਖੋਜ ਸੰਸਥਾਨ",
  "Kerala Agricultural University": "ਕੇਰਲ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ",
  "Tamil Nadu Agricultural University": "ਤਮਿਲਨਾਡੂ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ",
  "Punjab Agricultural University (PAU)": "ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ (PAU)",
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
  "Amritsar": "ਅੰਮ੍ਰਿਤਸਰ",
  "Barnala": "ਬਰਨਾਲਾ",
  "Bathinda": "ਬਠਿੰਡਾ",
  "Faridkot": "ਫਰੀਦਕੋਟ",
  "Fatehgarh Sahib": "ਫਤਿਹਗੜ੍ਹ ਸਾਹਿਬ",
  "Fazilka": "ਫਾਜ਼ਿਲਕਾ",
  "Ferozepur": "ਫਿਰੋਜ਼ਪੁਰ",
  "Gurdaspur": "ਗੁਰਦਾਸਪੁਰ",
  "Hoshiarpur": "ਹੁਸ਼ਿਆਰਪੁਰ",
  "Jalandhar": "ਜਲੰਧਰ",
  "Kapurthala": "ਕਪੂਰਥਲਾ",
  "Ludhiana": "ਲੁਧਿਆਣਾ",
  "Malerkotla": "ਮਲੇਰਕੋਟਲਾ",
  "Mansa": "ਮਾਨਸਾ",
  "Moga": "ਮੋਗਾ",
  "Mohali (SAS Nagar)": "ਮੋਹਾਲੀ (ਐਸਏਐਸ ਨਗਰ)",
  "Pathankot": "ਪਠਾਨਕੋਟ",
  "Patiala": "ਪਟਿਆਲਾ",
  "Rupnagar": "ਰੂਪਨਗਰ",
  "Sangrur": "ਸੰਗਰੂਰ",
  "Shahid Bhagat Singh Nagar": "ਸ਼ਹੀਦ ਭਗਤ ਸਿੰਘ ਨਗਰ",
  "Sri Muktsar Sahib": "ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ",
  "Tarn Taran": "ਤਰਨ ਤਾਰਨ",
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
"Apply the basal phosphorus source at sowing.": [
  "बुवाई के समय फॉस्फोरस वाला आधार उर्वरक डालें।",
  "ਬਿਜਾਈ ਸਮੇਂ ਫਾਸਫੋਰਸ ਵਾਲੀ ਮੁੱਢਲੀ ਖਾਦ ਪਾਓ।"
],
"Use the PAU wheat nitrogen schedule, with the first irrigation around crown-root initiation; adjust timing for sowing date and field conditions.": [
  "PAU की गेहूँ नाइट्रोजन समय-सारणी अपनाएँ। पहली सिंचाई क्राउन रूट इनिशिएशन के आसपास करें और बुवाई की तारीख तथा खेत की स्थिति के अनुसार समय समायोजित करें।",
  "PAU ਦੀ ਕਣਕ ਨਾਈਟ੍ਰੋਜਨ ਸਮਾਂ-ਸਾਰਣੀ ਅਪਣਾਓ। ਪਹਿਲੀ ਸਿੰਚਾਈ ਕਰਾਊਨ ਰੂਟ ਇਨੀਸ਼ੀਏਸ਼ਨ ਦੇ ਆਸ-ਪਾਸ ਕਰੋ ਅਤੇ ਬਿਜਾਈ ਦੀ ਮਿਤੀ ਤੇ ਖੇਤ ਦੀ ਹਾਲਤ ਅਨੁਸਾਰ ਸਮਾਂ ਬਦਲੋ।"
],
"Use the PAU LCC guidance at the second irrigation where applicable; LCC thresholds and doses are included in LCC['wheat'].": [
  "जहाँ लागू हो, दूसरी सिंचाई पर PAU की LCC सलाह अपनाएँ। LCC की सीमाएँ और मात्राएँ गेहूँ की LCC समय-सारणी में दी गई हैं।",
  "ਜਿੱਥੇ ਲਾਗੂ ਹੋਵੇ, ਦੂਜੀ ਸਿੰਚਾਈ ਸਮੇਂ PAU ਦੀ LCC ਸਲਾਹ ਅਪਣਾਓ। LCC ਦੀਆਂ ਹੱਦਾਂ ਅਤੇ ਮਾਤਰਾਵਾਂ ਕਣਕ ਦੀ LCC ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਨ।"
],
"PAU Punjab recommendation.": [
  "यह पंजाब कृषि विश्वविद्यालय (PAU), पंजाब की सिफ़ारिश है।",
  "ਇਹ ਪੰਜਾਬ ਖੇਤੀਬਾੜੀ ਯੂਨੀਵਰਸਿਟੀ (PAU), ਪੰਜਾਬ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਹੈ।"
],
"DAP and SSP are alternative phosphorus sources, not cumulative.": [
  "DAP और SSP फॉस्फोरस के वैकल्पिक स्रोत हैं। दोनों की मात्रा एक साथ न डालें।",
  "DAP ਅਤੇ SSP ਫਾਸਫੋਰਸ ਦੇ ਬਦਲਵੇਂ ਸਰੋਤ ਹਨ। ਦੋਵਾਂ ਦੀ ਮਾਤਰਾ ਇਕੱਠੀ ਨਾ ਪਾਓ।"
],
"Deduct DAP nitrogen credit from urea when DAP is used.": [
  "DAP का उपयोग करने पर उससे मिलने वाली नाइट्रोजन की मात्रा यूरिया की मात्रा से घटाएँ।",
  "DAP ਵਰਤਣ ਸਮੇਂ ਇਸ ਤੋਂ ਮਿਲਣ ਵਾਲੀ ਨਾਈਟ੍ਰੋਜਨ ਦੀ ਮਾਤਰਾ ਯੂਰੀਆ ਦੀ ਮਾਤਰਾ ਵਿੱਚੋਂ ਘਟਾਓ।"
],
"Confirm establishment system and variety.": [
  "धान की रोपाई या बुवाई की प्रणाली और किस्म की पुष्टि करें।",
  "ਝੋਨੇ ਦੀ ਲਵਾਈ ਜਾਂ ਬਿਜਾਈ ਦੀ ਪ੍ਰਣਾਲੀ ਅਤੇ ਕਿਸਮ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"
],
"DAP and SSP are alternative phosphorus sources.": [
  "DAP और SSP फॉस्फोरस के वैकल्पिक स्रोत हैं।",
  "DAP ਅਤੇ SSP ਫਾਸਫੋਰਸ ਦੇ ਬਦਲਵੇਂ ਸਰੋਤ ਹਨ।"
],
"LCC is meaningful only when leaves are free from pest/disease damage.": [
  "LCC की जाँच तभी उपयोगी है जब पत्तियाँ कीट या रोग से क्षतिग्रस्त न हों।",
  "LCC ਜਾਂਚ ਤਾਂ ਹੀ ਲਾਭਦਾਇਕ ਹੈ ਜਦੋਂ ਪੱਤਿਆਂ ਨੂੰ ਕੀੜਿਆਂ ਜਾਂ ਬਿਮਾਰੀ ਦਾ ਨੁਕਸਾਨ ਨਾ ਹੋਇਆ ਹੋਵੇ।"
],
"Confirm current local PAU potato recommendation and soil-test status.": [
  "वर्तमान स्थानीय PAU आलू सिफ़ारिश और मिट्टी-जाँच की स्थिति की पुष्टि करें।",
  "ਮੌਜੂਦਾ ਸਥਾਨਕ PAU ਆਲੂ ਸਿਫ਼ਾਰਸ਼ ਅਤੇ ਮਿੱਟੀ ਜਾਂਚ ਦੀ ਸਥਿਤੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"
],
"Rates are per acre.": [
  "ये मात्राएँ प्रति एकड़ हैं।",
  "ਇਹ ਮਾਤਰਾਵਾਂ ਪ੍ਰਤੀ ਏਕੜ ਹਨ।"
],
"The alternative product option is not cumulative with the selected option.": [
  "वैकल्पिक उर्वरक विकल्प को चुने गए विकल्प के साथ न मिलाएँ।",
  "ਵਿਕਲਪਕ ਖਾਦ ਵਾਲੇ ਵਿਕਲਪ ਨੂੰ ਚੁਣੇ ਹੋਏ ਵਿਕਲਪ ਨਾਲ ਨਾ ਮਿਲਾਓ।"
],
"Source is ICAR-CTCRI; regional suitability must be confirmed.": [
  "स्रोत ICAR-CTCRI है। अपने क्षेत्र के लिए इसकी उपयुक्तता की पुष्टि करें।",
  "ਸਰੋਤ ICAR-CTCRI ਹੈ। ਆਪਣੇ ਖੇਤਰ ਲਈ ਇਸ ਦੀ ਉਚਿਤਤਾ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"
],
"Organic manure should be accounted for separately.": [
  "जैविक खाद से मिलने वाले पोषक तत्वों की गणना अलग से करें।",
  "ਜੈਵਿਕ ਖਾਦ ਤੋਂ ਮਿਲਣ ਵਾਲੇ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਗਿਣਤੀ ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਕਰੋ।"
],
"TNAU source; confirm local Punjab recommendation.": [
  "यह TNAU का स्रोत है। पंजाब के लिए स्थानीय सिफ़ारिश की पुष्टि करें।",
  "ਇਹ TNAU ਦਾ ਸਰੋਤ ਹੈ। ਪੰਜਾਬ ਲਈ ਸਥਾਨਕ ਸਿਫ਼ਾਰਸ਼ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"
],
"Do not mix standard and hybrid schedules.": [
  "सामान्य और हाइब्रिड समय-सारणी को एक साथ न मिलाएँ।",
  "ਆਮ ਅਤੇ ਹਾਈਬ੍ਰਿਡ ਸਮਾਂ-ਸਾਰਣੀਆਂ ਨੂੰ ਇਕੱਠੇ ਨਾ ਮਿਲਾਓ।"
],
"KAU Kerala schedule; not a Punjab-validated recommendation.": [
  "यह केरल की KAU समय-सारणी है और पंजाब के लिए सत्यापित सिफ़ारिश नहीं है।",
  "ਇਹ ਕੇਰਲ ਦੀ KAU ਸਮਾਂ-ਸਾਰਣੀ ਹੈ ਅਤੇ ਪੰਜਾਬ ਲਈ ਤਸਦੀਕਸ਼ੁਦਾ ਸਿਫ਼ਾਰਸ਼ ਨਹੀਂ ਹੈ।"
],
"Not applicable to mature tea without yield/pruning-based calculation.": [
  "उपज और छँटाई के आधार पर गणना किए बिना इसे परिपक्व चाय के लिए लागू न करें।",
  "ਝਾੜ ਅਤੇ ਛੰਗਾਈ ਦੇ ਆਧਾਰ 'ਤੇ ਗਿਣਤੀ ਕੀਤੇ ਬਿਨਾਂ ਇਸ ਨੂੰ ਪੱਕੀ ਚਾਹ ਲਈ ਲਾਗੂ ਨਾ ਕਰੋ।"
],

// ==================== WHEAT ====================

"PAU soil-test-based wheat product quantities selected from the available organic-carbon and Olsen-phosphorus classes.": [
  "उपलब्ध जैविक कार्बन और ओल्सेन फॉस्फोरस श्रेणियों के आधार पर PAU की मिट्टी-जाँच वाली गेहूँ उर्वरक मात्रा चुनी गई है।",
  "ਉਪਲਬਧ ਜੈਵਿਕ ਕਾਰਬਨ ਅਤੇ ਓਲਸਨ ਫਾਸਫੋਰਸ ਸ਼੍ਰੇਣੀਆਂ ਦੇ ਆਧਾਰ 'ਤੇ PAU ਦੀ ਮਿੱਟੀ-ਜਾਂਚ ਵਾਲੀ ਕਣਕ ਖਾਦ ਦੀ ਮਾਤਰਾ ਚੁਣੀ ਗਈ ਹੈ।"
],

"Sowing date is available; classify timely versus late-sown wheat before applying the first-irrigation LCC urea amount.": [
  "बुवाई की तारीख उपलब्ध है। पहली सिंचाई पर LCC के अनुसार यूरिया डालने से पहले यह निर्धारित करें कि गेहूँ समय पर बोया गया है या देर से।",
  "ਬਿਜਾਈ ਦੀ ਮਿਤੀ ਉਪਲਬਧ ਹੈ। ਪਹਿਲੀ ਸਿੰਚਾਈ ਸਮੇਂ LCC ਅਨੁਸਾਰ ਯੂਰੀਆ ਪਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਪਤਾ ਕਰੋ ਕਿ ਕਣਕ ਸਮੇਂ ਸਿਰ ਬੀਜੀ ਗਈ ਹੈ ਜਾਂ ਦੇਰ ਨਾਲ।"
],
"Sowing date is not available. Stage-based advice is provided; timely/late-sown LCC dose cannot be selected.": [
  "बुवाई की तारीख उपलब्ध नहीं है। फसल की अवस्था के आधार पर सलाह दी गई है, लेकिन समय पर या देर से बोई गई गेहूँ के लिए LCC यूरिया की मात्रा निर्धारित नहीं की जा सकती।",
  "ਬਿਜਾਈ ਦੀ ਮਿਤੀ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਫ਼ਸਲ ਦੀ ਅਵਸਥਾ ਅਨੁਸਾਰ ਸਲਾਹ ਦਿੱਤੀ ਗਈ ਹੈ, ਪਰ ਸਮੇਂ ਸਿਰ ਜਾਂ ਦੇਰ ਨਾਲ ਬੀਜੀ ਕਣਕ ਲਈ LCC ਯੂਰੀਆ ਦੀ ਮਾਤਰਾ ਨਹੀਂ ਚੁਣੀ ਜਾ ਸਕਦੀ।"
],

// ==================== RICE ====================

"PAU rice guidance selected by the recognized rice system and variety group. Apply nitrogen in splits and use LCC where specified.": [
  "मान्यता प्राप्त धान प्रणाली और किस्म के आधार पर PAU की सलाह चुनी गई है। नाइट्रोजन को अलग-अलग चरणों में डालें और जहाँ बताया गया हो वहाँ LCC का उपयोग करें।",
  "ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਝੋਨਾ ਪ੍ਰਣਾਲੀ ਅਤੇ ਕਿਸਮ ਦੇ ਆਧਾਰ 'ਤੇ PAU ਦੀ ਸਲਾਹ ਚੁਣੀ ਗਈ ਹੈ। ਨਾਈਟ੍ਰੋਜਨ ਵੱਖ-ਵੱਖ ਪੜਾਵਾਂ ਵਿੱਚ ਪਾਓ ਅਤੇ ਜਿੱਥੇ ਦੱਸਿਆ ਗਿਆ ਹੋਵੇ ਉੱਥੇ LCC ਦੀ ਵਰਤੋਂ ਕਰੋ।"
],
"Transplanted rice: basal urea 25 kg/acre; begin LCC observations at 14 days after transplanting and repeat every 7 days. Apply 25 kg urea/acre when the reading meets the PAU threshold.": [
  "रोपाई वाले धान में रोपाई के समय 25 किलोग्राम यूरिया प्रति एकड़ डालें। रोपाई के 14 दिन बाद LCC से पत्तियों का निरीक्षण शुरू करें और हर 7 दिन बाद दोहराएँ। PAU की निर्धारित सीमा पूरी होने पर 25 किलोग्राम यूरिया प्रति एकड़ डालें।",
  "ਲਾਏ ਹੋਏ ਝੋਨੇ ਵਿੱਚ ਲਵਾਈ ਸਮੇਂ 25 ਕਿਲੋ ਯੂਰੀਆ ਪ੍ਰਤੀ ਏਕੜ ਪਾਓ। ਲਵਾਈ ਤੋਂ 14 ਦਿਨ ਬਾਅਦ LCC ਨਾਲ ਪੱਤਿਆਂ ਦੀ ਜਾਂਚ ਸ਼ੁਰੂ ਕਰੋ ਅਤੇ ਹਰ 7 ਦਿਨ ਬਾਅਦ ਦੁਹਰਾਓ। PAU ਦੀ ਨਿਰਧਾਰਤ ਹੱਦ ਪੂਰੀ ਹੋਣ 'ਤੇ 25 ਕਿਲੋ ਯੂਰੀਆ ਪ੍ਰਤੀ ਏਕੜ ਪਾਓ।"
],
"Basmati: no basal urea in the cited LCC schedule; begin LCC observations at 21 days and repeat every 7 days. Use the variety-specific shade threshold and 9 kg urea/acre dose.": [
  "बासमती धान में दी गई LCC समय-सारणी के अनुसार शुरुआत में यूरिया न डालें। 21 दिन बाद LCC निरीक्षण शुरू करें और हर 7 दिन बाद दोहराएँ। किस्म के अनुसार निर्धारित पत्ती के रंग की सीमा और 9 किलोग्राम यूरिया प्रति एकड़ की मात्रा अपनाएँ।",
  "ਬਾਸਮਤੀ ਝੋਨੇ ਵਿੱਚ ਦਿੱਤੀ LCC ਸਮਾਂ-ਸਾਰਣੀ ਅਨੁਸਾਰ ਸ਼ੁਰੂ ਵਿੱਚ ਯੂਰੀਆ ਨਾ ਪਾਓ। 21 ਦਿਨਾਂ ਬਾਅਦ LCC ਜਾਂਚ ਸ਼ੁਰੂ ਕਰੋ ਅਤੇ ਹਰ 7 ਦਿਨ ਬਾਅਦ ਦੁਹਰਾਓ। ਕਿਸਮ ਅਨੁਸਾਰ ਨਿਰਧਾਰਤ ਪੱਤੇ ਦੇ ਰੰਗ ਦੀ ਹੱਦ ਅਤੇ 9 ਕਿਲੋ ਯੂਰੀਆ ਪ੍ਰਤੀ ਏਕੜ ਦੀ ਮਾਤਰਾ ਵਰਤੋ।"
],
"DSR: apply the first 25 kg urea/acre at 28 days; begin LCC observations at 42 days and repeat every 7 days.": [
  "सीधी बुवाई वाले धान (DSR) में 28 दिन पर पहली बार 25 किलोग्राम यूरिया प्रति एकड़ डालें। 42 दिन बाद LCC निरीक्षण शुरू करें और हर 7 दिन बाद दोहराएँ।",
  "ਸਿੱਧੀ ਬਿਜਾਈ ਵਾਲੇ ਝੋਨੇ (DSR) ਵਿੱਚ 28 ਦਿਨਾਂ 'ਤੇ ਪਹਿਲੀ ਵਾਰ 25 ਕਿਲੋ ਯੂਰੀਆ ਪ੍ਰਤੀ ਏਕੜ ਪਾਓ। 42 ਦਿਨਾਂ ਬਾਅਦ LCC ਜਾਂਚ ਸ਼ੁਰੂ ਕਰੋ ਅਤੇ ਹਰ 7 ਦਿਨ ਬਾਅਦ ਦੁਹਰਾਓ।"
],
"Use the PAU DSBR schedule and adjust for green manure or preceding moong where relevant.": [
  "PAU की DSBR समय-सारणी अपनाएँ। जहाँ आवश्यक हो, हरी खाद या पिछली मूँग की फसल के अनुसार मात्रा समायोजित करें।",
  "PAU ਦੀ DSBR ਸਮਾਂ-ਸਾਰਣੀ ਅਪਣਾਓ। ਜਿੱਥੇ ਲੋੜ ਹੋਵੇ, ਹਰੀ ਖਾਦ ਜਾਂ ਪਿਛਲੀ ਮੂੰਗੀ ਦੀ ਫ਼ਸਲ ਅਨੁਸਾਰ ਮਾਤਰਾ ਬਦਲੋ।"
],
"Omit phosphorus to rice following wheat that received its recommended phosphorus dose.": [
  "यदि पिछली गेहूँ की फसल को फॉस्फोरस की अनुशंसित मात्रा दी गई थी, तो उसके बाद धान में फॉस्फोरस न डालें।",
  "ਜੇ ਪਿਛਲੀ ਕਣਕ ਦੀ ਫ਼ਸਲ ਨੂੰ ਫਾਸਫੋਰਸ ਦੀ ਸਿਫ਼ਾਰਸ਼ੀ ਮਾਤਰਾ ਦਿੱਤੀ ਗਈ ਸੀ, ਤਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਝੋਨੇ ਵਿੱਚ ਫਾਸਫੋਰਸ ਨਾ ਪਾਓ।"
],

// ==================== MAIZE ====================

"General maize stage advice: split nitrogen across sowing, knee-high and pre-tasseling stages; do not apply before heavy rain.": [
  "मक्के में नाइट्रोजन को तीन चरणों में बाँटकर डालें: बुवाई के समय, पौधे के घुटने तक ऊँचे होने पर और बालियाँ निकलने से पहले। भारी बारिश से पहले खाद न डालें।",
  "ਮੱਕੀ ਵਿੱਚ ਨਾਈਟ੍ਰੋਜਨ ਤਿੰਨ ਪੜਾਵਾਂ ਵਿੱਚ ਪਾਓ: ਬਿਜਾਈ ਸਮੇਂ, ਬੂਟਾ ਗੋਡੇ ਜਿੰਨਾ ਉੱਚਾ ਹੋਣ 'ਤੇ ਅਤੇ ਸਿੱਟੇ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ। ਭਾਰੀ ਮੀਂਹ ਤੋਂ ਪਹਿਲਾਂ ਖਾਦ ਨਾ ਪਾਓ।"
],
"The PAU numeric maize schedule requires a recognized Group A or Group B variety. Select the correct group/variety.": [
  "PAU की संख्यात्मक मक्का समय-सारणी के लिए मान्यता प्राप्त ग्रुप A या ग्रुप B किस्म आवश्यक है। सही किस्म या ग्रुप चुनें।",
  "PAU ਦੀ ਅੰਕੀ ਮੱਕੀ ਸਮਾਂ-ਸਾਰਣੀ ਲਈ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਗਰੁੱਪ A ਜਾਂ ਗਰੁੱਪ B ਕਿਸਮ ਲੋੜੀਂਦੀ ਹੈ। ਸਹੀ ਕਿਸਮ ਜਾਂ ਗਰੁੱਪ ਚੁਣੋ।"
],
"At sowing: basal fertilizer.": [
  "बुवाई के समय आधार खाद डालें।",
  "ਬਿਜਾਈ ਸਮੇਂ ਮੁੱਢਲੀ ਖਾਦ ਪਾਓ।"
],
"At knee-high stage: first top-dressing.": [
  "पौधे के घुटने तक ऊँचे होने पर पहली बार ऊपर से खाद डालें।",
  "ਬੂਟਾ ਗੋਡੇ ਜਿੰਨਾ ਉੱਚਾ ਹੋਣ 'ਤੇ ਪਹਿਲੀ ਵਾਰ ਉੱਪਰੋਂ ਖਾਦ ਪਾਓ।"
],
"Before tasseling: remaining nitrogen according to PAU schedule.": [
  "PAU की समय-सारणी के अनुसार बालियाँ निकलने से पहले बची हुई नाइट्रोजन डालें।",
  "PAU ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਅਨੁਸਾਰ ਸਿੱਟੇ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ ਬਾਕੀ ਨਾਈਟ੍ਰੋਜਨ ਪਾਓ।"
],
"Apply basal fertilizer at sowing.": [
  "बुवाई के समय आधार खाद डालें।",
  "ਬਿਜਾਈ ਸਮੇਂ ਮੁੱਢਲੀ ਖਾਦ ਪਾਓ।"
],
"Top-dress nitrogen at knee-high stage.": [
  "मक्के के पौधे के घुटने तक ऊँचे होने पर ऊपर से नाइट्रोजन डालें।",
  "ਮੱਕੀ ਦਾ ਬੂਟਾ ਗੋਡੇ ਜਿੰਨਾ ਉੱਚਾ ਹੋਣ 'ਤੇ ਉੱਪਰੋਂ ਨਾਈਟ੍ਰੋਜਨ ਪਾਓ।"
],
"Apply the remaining nitrogen before tasseling, following the applicable PAU schedule.": [
  "लागू PAU समय-सारणी के अनुसार बालियाँ निकलने से पहले बची हुई नाइट्रोजन डालें।",
  "ਲਾਗੂ PAU ਸਮਾਂ-ਸਾਰਣੀ ਅਨੁਸਾਰ ਸਿੱਟੇ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ ਬਾਕੀ ਨਾਈਟ੍ਰੋਜਨ ਪਾਓ।"
],

// ==================== SUGARCANE ====================

"Plant crop: apply basal phosphorus and split nitrogen during early crop growth.": [
  "नई गन्ना फसल में शुरुआती बढ़वार के दौरान आधार के रूप में फॉस्फोरस डालें और नाइट्रोजन को अलग-अलग किस्तों में दें।",
  "ਨਵੇਂ ਗੰਨੇ ਦੀ ਫ਼ਸਲ ਵਿੱਚ ਸ਼ੁਰੂਆਤੀ ਵਾਧੇ ਦੌਰਾਨ ਮੁੱਢਲੀ ਖਾਦ ਵਜੋਂ ਫਾਸਫੋਰਸ ਪਾਓ ਅਤੇ ਨਾਈਟ੍ਰੋਜਨ ਵੱਖ-ਵੱਖ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਦਿਓ।"
],
"Ratoon crop: begin fertilizer application after ratoon establishment and follow the PAU ratoon schedule.": [
  "पेड़ी गन्ने में नई बढ़वार स्थापित होने के बाद खाद डालना शुरू करें और PAU की पेड़ी फसल वाली समय-सारणी अपनाएँ।",
  "ਮੁੱਢੀ ਗੰਨੇ ਦੀ ਫ਼ਸਲ ਵਿੱਚ ਨਵੀਂ ਫੁੱਟ ਸਥਾਪਿਤ ਹੋਣ ਤੋਂ ਬਾਅਦ ਖਾਦ ਪਾਉਣੀ ਸ਼ੁਰੂ ਕਰੋ ਅਤੇ PAU ਦੀ ਮੁੱਢੀ ਫ਼ਸਲ ਵਾਲੀ ਸਮਾਂ-ਸਾਰਣੀ ਅਪਣਾਓ।"
],
"PAU specifies a reduced urea quantity after potato as a sugarcane intercrop; verify the relevant crop sequence.": [
  "आलू के साथ अंतरफसल के रूप में गन्ना लेने के बाद PAU कम यूरिया मात्रा बताता है। संबंधित फसल क्रम की पुष्टि करें।",
  "ਆਲੂ ਦੇ ਨਾਲ ਅੰਤਰ-ਫ਼ਸਲ ਵਜੋਂ ਗੰਨਾ ਲੈਣ ਤੋਂ ਬਾਅਦ PAU ਘੱਟ ਯੂਰੀਆ ਮਾਤਰਾ ਦੱਸਦਾ ਹੈ। ਸੰਬੰਧਿਤ ਫ਼ਸਲੀ ਕ੍ਰਮ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"
],

// ==================== POTATO ====================

"PAU Punjab reference option using urea and SSP. A separate DAP + urea + MOP option is available; do not combine both options.": [
  "यह PAU पंजाब का यूरिया और SSP वाला विकल्प है। DAP + यूरिया + MOP का एक अलग विकल्प भी उपलब्ध है। दोनों विकल्पों को एक साथ न मिलाएँ।",
  "ਇਹ PAU ਪੰਜਾਬ ਦਾ ਯੂਰੀਆ ਅਤੇ SSP ਵਾਲਾ ਵਿਕਲਪ ਹੈ। DAP + ਯੂਰੀਆ + MOP ਦਾ ਵੱਖਰਾ ਵਿਕਲਪ ਵੀ ਉਪਲਬਧ ਹੈ। ਦੋਵੇਂ ਵਿਕਲਪ ਇਕੱਠੇ ਨਾ ਵਰਤੋ।"
],
"Apply all phosphorus and potassium and half the nitrogen at planting.": [
  "आलू लगाते समय फॉस्फोरस और पोटैशियम की पूरी मात्रा तथा नाइट्रोजन की आधी मात्रा डालें।",
  "ਆਲੂ ਲਗਾਉਣ ਸਮੇਂ ਫਾਸਫੋਰਸ ਅਤੇ ਪੋਟਾਸ਼ੀਅਮ ਦੀ ਪੂਰੀ ਮਾਤਰਾ ਅਤੇ ਨਾਈਟ੍ਰੋਜਨ ਦੀ ਅੱਧੀ ਮਾਤਰਾ ਪਾਓ।"
],
"Apply the remaining nitrogen at earthing-up.": [
  "मिट्टी चढ़ाने के समय बची हुई नाइट्रोजन डालें।",
  "ਮਿੱਟੀ ਚੜ੍ਹਾਉਣ ਸਮੇਂ ਬਾਕੀ ਨਾਈਟ੍ਰੋਜਨ ਪਾਓ।"
],

// ==================== CASSAVA ====================

"ICAR-CTCRI reference schedule. Use either the high-yielding schedule or the local/M-4 schedule according to crop type; do not combine them.": [
  "यह ICAR-CTCRI की संदर्भ समय-सारणी है। फसल के प्रकार के अनुसार अधिक उपज वाली या स्थानीय/M-4 समय-सारणी में से केवल एक अपनाएँ। दोनों को एक साथ न मिलाएँ।",
  "ਇਹ ICAR-CTCRI ਦੀ ਹਵਾਲਾ ਸਮਾਂ-ਸਾਰਣੀ ਹੈ। ਫ਼ਸਲ ਦੀ ਕਿਸਮ ਅਨੁਸਾਰ ਵੱਧ ਝਾੜ ਵਾਲੀ ਜਾਂ ਸਥਾਨਕ/M-4 ਸਮਾਂ-ਸਾਰਣੀ ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਅਪਣਾਓ। ਦੋਵਾਂ ਨੂੰ ਇਕੱਠੇ ਨਾ ਵਰਤੋ।"
],
"At planting: apply the basal portion, including all phosphorus and about half the nitrogen and potassium.": [
  "ਕਸावा लगाते समय आधार मात्रा डालें। इसमें पूरा फॉस्फोरस और लगभग आधी नाइट्रोजन तथा पोटैशियम शामिल करें।",
  "ਕਸਾਵਾ ਲਗਾਉਣ ਸਮੇਂ ਮੁੱਢਲੀ ਮਾਤਰਾ ਪਾਓ। ਇਸ ਵਿੱਚ ਸਾਰਾ ਫਾਸਫੋਰਸ ਅਤੇ ਲਗਭਗ ਅੱਧੀ ਨਾਈਟ੍ਰੋਜਨ ਤੇ ਪੋਟਾਸ਼ੀਅਮ ਸ਼ਾਮਲ ਕਰੋ।"
],
"At 45-60 days after planting: apply the remaining nitrogen and potassium.": [
  "रोपण के 45–60 दिन बाद बची हुई नाइट्रोजन और पोटैशियम डालें।",
  "ਲਗਾਉਣ ਤੋਂ 45–60 ਦਿਨ ਬਾਅਦ ਬਾਕੀ ਨਾਈਟ੍ਰੋਜਨ ਅਤੇ ਪੋਟਾਸ਼ੀਅਮ ਪਾਓ।"
],

// ==================== TOMATO ====================

"TNAU field recommendation shown as a regional reference, not a Punjab-verified prescription. The standard and hybrid schedules are alternatives.": [
  "यह TNAU की खेत संबंधी सिफ़ारिश है, जिसे क्षेत्रीय संदर्भ के रूप में दिखाया गया है। यह पंजाब के लिए सत्यापित सिफ़ारिश नहीं है। सामान्य और हाइब्रिड समय-सारणी अलग-अलग विकल्प हैं।",
  "ਇਹ TNAU ਦੀ ਖੇਤ ਸੰਬੰਧੀ ਸਿਫ਼ਾਰਸ਼ ਹੈ, ਜੋ ਖੇਤਰੀ ਹਵਾਲੇ ਵਜੋਂ ਦਿੱਤੀ ਗਈ ਹੈ। ਇਹ ਪੰਜਾਬ ਲਈ ਤਸਦੀਕਸ਼ੁਦਾ ਸਿਫ਼ਾਰਸ਼ ਨਹੀਂ ਹੈ। ਆਮ ਅਤੇ ਹਾਈਬ੍ਰਿਡ ਸਮਾਂ-ਸਾਰਣੀਆਂ ਵੱਖਰੇ ਵਿਕਲਪ ਹਨ।"
],
"Apply basal nutrients at transplanting.": [
  "पौधों की रोपाई के समय आधार पोषक तत्व डालें।",
  "ਬੂਟਿਆਂ ਦੀ ਲਵਾਈ ਸਮੇਂ ਮੁੱਢਲੇ ਪੋਸ਼ਕ ਤੱਤ ਪਾਓ।"
],
"For the standard field schedule, apply the remaining nitrogen around 30 days after planting.": [
  "सामान्य खेत समय-सारणी के अनुसार रोपण के लगभग 30 दिन बाद बची हुई नाइट्रोजन डालें।",
  "ਆਮ ਖੇਤ ਸਮਾਂ-ਸਾਰਣੀ ਅਨੁਸਾਰ ਲਗਾਉਣ ਤੋਂ ਲਗਭਗ 30 ਦਿਨ ਬਾਅਦ ਬਾਕੀ ਨਾਈਟ੍ਰੋਜਨ ਪਾਓ।"
],
"For hybrid schedules, follow the source-specific split schedule; do not combine with the standard schedule.": [
  "हाइब्रिड किस्म के लिए स्रोत में दी गई किस्तों वाली समय-सारणी अपनाएँ। इसे सामान्य समय-सारणी के साथ न मिलाएँ।",
  "ਹਾਈਬ੍ਰਿਡ ਕਿਸਮ ਲਈ ਸਰੋਤ ਵਿੱਚ ਦਿੱਤੀ ਕਿਸ਼ਤਾਂ ਵਾਲੀ ਸਮਾਂ-ਸਾਰਣੀ ਅਪਣਾਓ। ਇਸ ਨੂੰ ਆਮ ਸਮਾਂ-ਸਾਰਣੀ ਨਾਲ ਨਾ ਮਿਲਾਓ।"
],

// ==================== TEA ====================

"Tea fertilizer schedule depends on soil pH, plant age, yield and pruning cycle. The available KAU numeric table is specifically for young tea on soil pH below 4.5; no numeric rate is issued without that condition.": [
  "चाय की खाद की समय-सारणी मिट्टी के pH, पौधे की उम्र, उपज और छँटाई चक्र पर निर्भर करती है। उपलब्ध KAU संख्यात्मक सारणी केवल 4.5 से कम pH वाली मिट्टी में उगाई गई युवा चाय के लिए है। इन शर्तों के बिना कोई संख्यात्मक मात्रा नहीं दी जाती।",
  "ਚਾਹ ਦੀ ਖਾਦ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਮਿੱਟੀ ਦੇ pH, ਬੂਟੇ ਦੀ ਉਮਰ, ਝਾੜ ਅਤੇ ਛੰਗਾਈ ਦੇ ਚੱਕਰ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ। ਉਪਲਬਧ KAU ਅੰਕੀ ਸਾਰਣੀ ਸਿਰਫ਼ 4.5 ਤੋਂ ਘੱਟ pH ਵਾਲੀ ਮਿੱਟੀ ਵਿੱਚ ਉਗਾਈ ਨਵੀਂ ਚਾਹ ਲਈ ਹੈ। ਇਨ੍ਹਾਂ ਸ਼ਰਤਾਂ ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਅੰਕੀ ਮਾਤਰਾ ਨਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ।"
],
"The source schedule is split across multiple applications during the year.": [
  "स्रोत की समय-सारणी के अनुसार वर्ष के दौरान खाद कई किस्तों में डालनी है।",
  "ਸਰੋਤ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਅਨੁਸਾਰ ਸਾਲ ਦੌਰਾਨ ਖਾਦ ਕਈ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਪਾਉਣੀ ਹੈ।"
],
"Apply phosphorus as specified by the source and confirm exact split timing from the local tea advisory.": [
  "स्रोत में बताई गई मात्रा के अनुसार फॉस्फोरस डालें और खाद की किस्तों का सही समय स्थानीय चाय कृषि सलाह से सुनिश्चित करें।",
  "ਸਰੋਤ ਵਿੱਚ ਦੱਸੀ ਮਾਤਰਾ ਅਨੁਸਾਰ ਫਾਸਫੋਰਸ ਪਾਓ ਅਤੇ ਖਾਦ ਦੀਆਂ ਕਿਸ਼ਤਾਂ ਦਾ ਸਹੀ ਸਮਾਂ ਸਥਾਨਕ ਚਾਹ ਖੇਤੀ ਸਲਾਹ ਤੋਂ ਪੱਕਾ ਕਰੋ।"
],

// ==================== APPLE ====================


"Apply FYM, phosphorus and potassium during the winter dormant period.": [
  "सर्दियों में पेड़ों की सुप्त अवस्था के दौरान FYM, फॉस्फोरस और पोटैशियम डालें।",
  "ਸਰਦੀਆਂ ਵਿੱਚ ਰੁੱਖਾਂ ਦੀ ਸੁੱਤੀ ਅਵਸਥਾ ਦੌਰਾਨ ਰੂੜੀ, ਫਾਸਫੋਰਸ ਅਤੇ ਪੋਟਾਸ਼ੀਅਮ ਪਾਓ।"
],
"Split nitrogen: one portion before flowering and the remaining portion after fruit set, following local horticulture guidance.": [
  "नाइट्रोजन को दो भागों में डालें: एक भाग फूल आने से पहले और बाकी फल लगने के बाद। स्थानीय बागवानी सलाह का पालन करें।",
  "ਨਾਈਟ੍ਰੋਜਨ ਦੋ ਹਿੱਸਿਆਂ ਵਿੱਚ ਪਾਓ: ਇੱਕ ਹਿੱਸਾ ਫੁੱਲ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਕੀ ਫਲ ਲੱਗਣ ਤੋਂ ਬਾਅਦ। ਸਥਾਨਕ ਬਾਗਬਾਨੀ ਸਲਾਹ ਦੀ ਪਾਲਣਾ ਕਰੋ।"
],

// ==================== SHARED LIMITATIONS ====================

"DAP and SSP are alternatives.": [
  "DAP और SSP एक-दूसरे के विकल्प हैं।",
  "DAP ਅਤੇ SSP ਇੱਕ-ਦੂਜੇ ਦੇ ਬਦਲ ਹਨ।"
],
"Rainfed rate depends on stored soil moisture.": [
  "वर्षा आधारित फसल की खाद मात्रा मिट्टी में उपलब्ध नमी पर निर्भर करती है।",
  "ਮੀਂਹ-ਆਧਾਰਿਤ ਫ਼ਸਲ ਦੀ ਖਾਦ ਮਾਤਰਾ ਮਿੱਟੀ ਵਿੱਚ ਮੌਜੂਦ ਨਮੀ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।"
],
"Use soil-test results for potassium.": [
  "पोटैशियम की मात्रा मिट्टी-जाँच के परिणामों के अनुसार तय करें।",
  "ਪੋਟਾਸ਼ੀਅਮ ਦੀ ਮਾਤਰਾ ਮਿੱਟੀ ਜਾਂਚ ਦੇ ਨਤੀਜਿਆਂ ਅਨੁਸਾਰ ਤੈਅ ਕਰੋ।"
],
"Plant and ratoon schedules are different.": [
  "मुख्य फसल और पेड़ी फसल की खाद समय-सारणी अलग-अलग होती है।",
  "ਮੁੱਖ ਫ਼ਸਲ ਅਤੇ ਮੁੱਢੀ ਫ਼ਸਲ ਦੀ ਖਾਦ ਸਮਾਂ-ਸਾਰਣੀ ਵੱਖਰੀ ਹੁੰਦੀ ਹੈ।"
],
"Conditional P and K products must not be applied without the relevant soil-test condition.": [
  "फॉस्फोरस और पोटैशियम वाले सशर्त उर्वरक मिट्टी-जाँच में संबंधित कमी की पुष्टि के बिना न डालें।",
  "ਫਾਸਫੋਰਸ ਅਤੇ ਪੋਟਾਸ਼ੀਅਮ ਵਾਲੀਆਂ ਸ਼ਰਤੀ ਖਾਦਾਂ ਮਿੱਟੀ ਜਾਂਚ ਵਿੱਚ ਸੰਬੰਧਿਤ ਘਾਟ ਦੀ ਪੁਸ਼ਟੀ ਤੋਂ ਬਿਨਾਂ ਨਾ ਪਾਓ।"
],
"Rates are per hectare.": [
  "ये मात्राएँ प्रति हेक्टेयर हैं।",
  "ਇਹ ਮਾਤਰਾਵਾਂ ਪ੍ਰਤੀ ਹੈਕ्टर ਹਨ।"
],
"No numeric rate issued because soil pH is missing or outside the extracted pH <4.5 schedule.": [
  "मिट्टी का pH उपलब्ध नहीं है या 4.5 से कम वाली उपलब्ध समय-सारणी की सीमा से बाहर है, इसलिए कोई संख्यात्मक मात्रा नहीं दी गई है।",
  "ਮਿੱਟੀ ਦਾ pH ਉਪਲਬਧ ਨਹੀਂ ਹੈ ਜਾਂ 4.5 ਤੋਂ ਘੱਟ ਵਾਲੀ ਉਪਲਬਧ ਸਮਾਂ-ਸਾਰਣੀ ਦੀ ਹੱਦ ਤੋਂ ਬਾਹਰ ਹੈ, ਇਸ ਲਈ ਕੋਈ ਅੰਕੀ ਮਾਤਰਾ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।"
],
"Mature tea requires yield, pruning and soil-test information.": [
  "परिपक्व चाय के लिए उपज, छँटाई और मिट्टी-जाँच की जानकारी आवश्यक है।",
  "ਪੱਕੀ ਚਾਹ ਲਈ ਝਾੜ, ਛੰਗਾਈ ਅਤੇ ਮਿੱਟੀ ਜਾਂਚ ਦੀ ਜਾਣਕਾਰੀ ਲੋੜੀਂਦੀ ਹੈ।"
],
"Tree age, spacing, rootstock, yield and region are needed for an orchard-level dose.": [
  "पूरे बाग की खाद मात्रा तय करने के लिए पेड़ों की उम्र, दूरी, रूटस्टॉक, उपज और क्षेत्र की जानकारी आवश्यक है।",
  "ਪੂਰੇ ਬਾਗ ਦੀ ਖਾਦ ਮਾਤਰਾ ਤੈਅ ਕਰਨ ਲਈ ਰੁੱਖਾਂ ਦੀ ਉਮਰ, ਆਪਸੀ ਦੂਰੀ, ਰੂਟਸਟਾਕ, ਝਾੜ ਅਤੇ ਖੇਤਰ ਦੀ ਜਾਣਕਾਰੀ ਲੋੜੀਂਦੀ ਹੈ।"
],
"Quantities are per tree, not per acre.": [
  "ये मात्राएँ प्रति पेड़ हैं, प्रति एकड़ नहीं।",
  "ਇਹ ਮਾਤਰਾਵਾਂ ਪ੍ਰਤੀ ਰੁੱਖ ਹਨ, ਪ੍ਰਤੀ ਏਕੜ ਨਹੀਂ।"
],
"Do not use this mature-tree example for young orchards.": [
  "परिपक्व पेड़ों की इस मात्रा को कम उम्र वाले बागों के लिए उपयोग न करें।",
  "ਪੱਕੇ ਰੁੱਖਾਂ ਵਾਲੀ ਇਸ ਮਾਤਰਾ ਨੂੰ ਛੋਟੀ ਉਮਰ ਦੇ ਬਾਗਾਂ ਲਈ ਨਾ ਵਰਤੋ।"
],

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
