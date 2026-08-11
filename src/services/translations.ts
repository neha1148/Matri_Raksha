import { LanguageCode, FirstAidTopic } from '../types';

export const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    appTitle: 'Matri Suraksha (Matri Raksha)',
    subTitle: 'Maternal Care / Emergency Support',
    hackathonTag: 'AI SDG GLOBAL HACKATHON 2026',
    hackathonSub: 'Innovative technology for maternal health',
    offlineModeOn: 'Offline Mode: ON',
    offlineFirst: 'Offline First',
    simulateInternet: 'Simulate Internet Connection',
    onlineConnected: 'Online (Connected to PHC)',
    selectLanguage: 'Select Preferred Language',
    selectLanguageSubtitle: 'Language choice applies across all voice guidance and screens.',
    next: 'Next ->',

    // Dashboard Buttons
    newScreening: 'New Screening',
    savedCases: 'Saved Cases',
    maternalFirstAid: 'Maternal First-Aid',
    emergencyDispatch: 'Emergency Dispatch',

    // Bottom voice dock
    tapToSpeak: 'Tap Mic to Speak symptoms / Tap Speaker to Hear first-aid help',
    listening: 'Listening: [Symptom Name]...',
    listeningActive: 'Listening to your voice...',

    // First Aid
    firstAidTitle: 'First-Aid',
    selectTopic: 'Select Emergency Topic',

    // New Screening Form
    patientDetails: 'Patient Screening Form',
    patientName: 'Patient Name',
    patientAge: 'Age (Years)',
    gestationalWeeks: 'Gestational Age (Weeks)',
    bpSystolic: 'Systolic BP (mmHg)',
    bpDiastolic: 'Diastolic BP (mmHg)',
    hemoglobin: 'Hemoglobin (Hb g/dL)',
    selectSymptoms: 'Select Present Symptoms (Voice Enabled):',
    calculateRisk: 'Evaluate Risk Triage ->',

    // Risk Result Screen
    highRiskRed: 'HIGH RISK (RED)',
    moderateRiskYellow: 'MODERATE RISK (YELLOW)',
    lowRiskGreen: 'LOW RISK (GREEN)',
    symptomsSummaryLabel: 'Symptoms Summary:',
    directAction: 'Direct Action',
    viewImmediateActions: 'View Immediate Actions',
    sendAlertToMO: 'Send Emergency Alert to MO',
    coordinateTransport: 'Coordinate Transport',
    readyToSync: 'Ready to Sync',
    syncedToMO: 'Synced to Medical Officer',

    // Modal
    immediateClinicalActions: 'Immediate Clinical Protocol',
    close: 'Close',

    // Saved Cases
    savedCasesTitle: 'Saved Patient Records (On-Device Local DB)',
    noSavedCases: 'No saved patient cases found locally.',
    syncAllPending: 'Sync All Pending Cases',
    patientId: 'Patient ID',
    vitals: 'Vitals',
    date: 'Date & Time',

    // Emergency Dispatch
    dispatchTitle: 'Emergency Transport Booking (108)',
    pickupLocation: 'Pick-up Location: Sub-Center Rampur (Sector 4)',
    destination: 'Destination: District Hospital Referral Centre (14 km)',
    ambulanceStatus: 'Ambulance WB-04-108 En Route',
    eta: 'Estimated Time of Arrival: 12 minutes',
    callMo: 'Call PHC Medical Officer Hotline (1800-ASHA-HELP)',
    dispatchSuccess: 'Emergency Transport Dispatched Successfully!',

    // Symptoms
    symHeadache: 'Severe headache',
    symBpHigh: 'High Blood Pressure (160/110 BP)',
    symBleeding: 'Vaginal bleeding',
    symSeizures: 'Seizures / Convulsions',
    symAbdominalPain: 'Severe upper abdominal pain',
    symSwelling: 'Swelling of face and hands',
    symBlurredVision: 'Blurred vision',
  },
  hi: {
    appTitle: 'मातृ सुरक्षा (मातृ रक्षा)',
    subTitle: 'मातृ देखभाल / आपातकालीन सहायता',
    hackathonTag: 'AI SDG ग्लोबल हैकाथॉन 2026',
    hackathonSub: 'मातृ स्वास्थ्य के लिए नवीन तकनीक',
    offlineModeOn: 'ऑफ़लाइन मोड: चालू',
    offlineFirst: 'ऑफ़लाइन फ़र्स्ट',
    simulateInternet: 'इंटरनेट कनेक्शन सिमुलेट करें',
    onlineConnected: 'ऑनलाइन (PHC से जुड़ा हुआ)',
    selectLanguage: 'अपनी भाषा चुनें',
    selectLanguageSubtitle: 'आपकी चुनी गई भाषा पूरी ऐप और वॉयस गाइडेंस में लागू होगी।',
    next: 'आगे बढ़ें ->',

    // Dashboard Buttons
    newScreening: 'नया परीक्षण (Screening)',
    savedCases: 'सहेजे गए मामले (Saved Cases)',
    maternalFirstAid: 'मातृ प्राथमिक चिकित्सा (First-Aid)',
    emergencyDispatch: 'आपातकालीन वाहन (Dispatch)',

    // Bottom voice dock
    tapToSpeak: 'लक्षण बोलने के लिए माइक दबाएं / प्राथमिक चिकित्सा सुनने के लिए स्पीकर दबाएं',
    listening: 'सुन रहा है: [लक्षण का नाम]...',
    listeningActive: 'आपकी आवाज सुनी जा रही है...',

    // First Aid
    firstAidTitle: 'प्राथमिक चिकित्सा (First-Aid)',
    selectTopic: 'आपातकालीन विषय चुनें',

    // New Screening Form
    patientDetails: 'गर्भवती महिला परीक्षण फॉर्म',
    patientName: 'मरीज का नाम',
    patientAge: 'आयु (वर्ष)',
    gestationalWeeks: 'गर्भावस्था सप्ताह',
    bpSystolic: 'सिस्टोलिक ब्लड प्रेशर (mmHg)',
    bpDiastolic: 'डायस्टोलिक ब्लड प्रेशर (mmHg)',
    hemoglobin: 'हीमोग्लोबिन (Hb g/dL)',
    selectSymptoms: 'मौजूद लक्षण चुनें (आवाज से भी बोल सकते हैं):',
    calculateRisk: 'जोखिम का मूल्यांकन करें ->',

    // Risk Result Screen
    highRiskRed: 'उच्च जोखिम (लाल / HIGH RISK)',
    moderateRiskYellow: 'मध्यम जोखिम (पीला / MODERATE)',
    lowRiskGreen: 'सामान्य / कम जोखिम (हरा / LOW)',
    symptomsSummaryLabel: 'लक्षणों का विवरण:',
    directAction: 'तत्काल कार्रवाई (Direct Action)',
    viewImmediateActions: 'तत्काल कदम देखें (View Actions)',
    sendAlertToMO: 'मेडिकल ऑफिसर को अलर्ट भेजें',
    coordinateTransport: 'एंबुलेंस / वाहन समन्वय करें',
    readyToSync: 'सिंक के लिए तैयार (Ready to Sync)',
    syncedToMO: 'मेडिकल ऑफिसर को सिंक हो गया',

    // Modal
    immediateClinicalActions: 'तत्काल नैदानिक निर्देश',
    close: 'बंद करें',

    // Saved Cases
    savedCasesTitle: 'सहेजे गए मरीज रिकॉर्ड (लोकल डेटाबेस)',
    noSavedCases: 'कोई लोकल मरीज रिकॉर्ड मौजूद नहीं है।',
    syncAllPending: 'सभी लंबित मामले सिंक करें',
    patientId: 'मरीज आईडी',
    vitals: 'वाइटल्स (BP/Hb)',
    date: 'दिनांक और समय',

    // Emergency Dispatch
    dispatchTitle: 'आपातकालीन एम्बुलेंस बुकिंग (108)',
    pickupLocation: 'पिक-अप स्थान: उप-स्वास्थ्य केंद्र रामपुर',
    destination: 'गंतव्य: जिला अस्पताल (14 किमी)',
    ambulanceStatus: 'एम्बुलेंस WB-04-108 रास्ते में है',
    eta: 'अनुमानित समय: 12 मिनट',
    callMo: 'PHC मेडिकल ऑफिसर हॉटलाइन कॉल करें',
    dispatchSuccess: 'आपातकालीन वाहन सफलतापूर्वक बुक किया गया!',

    // Symptoms
    symHeadache: 'गंभीर सिरदर्द',
    symBpHigh: 'उच्च रक्तचाप (160/110 BP)',
    symBleeding: 'योनि से रक्तस्राव',
    symSeizures: 'दौरे / ऐंठन',
    symAbdominalPain: 'पेट के ऊपरी हिस्से में तेज दर्द',
    symSwelling: 'चेहरे और हाथों में सूजन',
    symBlurredVision: 'धुंधला दिखाई देना',
  },
  mr: {
    appTitle: 'मातृ सुरक्षा (मातृ रक्षा)',
    subTitle: 'माता काळजी आणि आपत्कालीन मदत',
    hackathonTag: 'AI SDG ग्लोबल हॅकाथॉन 2026',
    hackathonSub: 'माता आरोग्यासाठी आधुनिक तंत्रज्ञान',
    offlineModeOn: 'ऑफलाईन मोड: सुरु',
    offlineFirst: 'ऑफलाईन फर्स्ट',
    simulateInternet: 'इंटरनेट कनेक्शन सिम्युलेट करा',
    onlineConnected: 'ऑनलाईन (PHC शी जोडलेले)',
    selectLanguage: 'तुमची भाषा निवडा',
    selectLanguageSubtitle: 'निवडलेली भाषा संपूर्ण ॲप आणि व्हॉईस गाइडन्ससाठी लागू होईल.',
    next: 'पुढे जा ->',

    // Dashboard Buttons
    newScreening: 'नवीन तपासणी (Screening)',
    savedCases: 'जतन केलेले रुग्ण (Saved Cases)',
    maternalFirstAid: 'मातृ प्रथमोपचार (First-Aid)',
    emergencyDispatch: 'आपत्कालीन वाहन (Dispatch)',

    // Bottom voice dock
    tapToSpeak: 'लक्षणे बोलण्यासाठी माईक दाबा / प्रथमोपचार ऐकण्यासाठी स्पीकर दाबा',
    listening: 'ऐकत आहे: [लक्षण नाव]...',
    listeningActive: 'तुमचा आवाज ऐकला जात आहे...',

    // First Aid
    firstAidTitle: 'प्रथमोपचार (First-Aid)',
    selectTopic: 'आपत्कालीन विषय निवडा',

    // New Screening Form
    patientDetails: 'माता तपासणी फॉर्म',
    patientName: 'रुग्णाचे नाव',
    patientAge: 'वय (वर्षे)',
    gestationalWeeks: 'गरोदरपणाचे आठवडे',
    bpSystolic: 'सिस्टोलिक रक्तदाब (mmHg)',
    bpDiastolic: 'डायस्टोलिक रक्तदाब (mmHg)',
    hemoglobin: 'हिमोग्लोबिन (Hb g/dL)',
    selectSymptoms: 'लक्षणे निवडा (आवाजाने देखील सांगू शकता):',
    calculateRisk: 'धोका पातळी तपासा ->',

    // Risk Result Screen
    highRiskRed: 'उच्च धोका (लाल / HIGH RISK)',
    moderateRiskYellow: 'मध्यम धोका (पिवळा)',
    lowRiskGreen: 'कमी धोका / सामान्य (हिरवा)',
    symptomsSummaryLabel: 'लक्षणांचा सारांश:',
    directAction: 'थेट कारवाई (Direct Action)',
    viewImmediateActions: 'तात्काळ उपाय पहा',
    sendAlertToMO: 'वैद्यकीय अधिकाऱ्याला अलर्ट पाठवा',
    coordinateTransport: 'ॲम्ब्युलन्स / वाहन व्यवस्था करा',
    readyToSync: 'सिंकसाठी तयार (Ready to Sync)',
    syncedToMO: 'वैद्यकीय अधिकाऱ्याला सिंक झाले',

    // Modal
    immediateClinicalActions: 'तात्काळ वैद्यकीय सूचना',
    close: 'बंद करा',

    // Saved Cases
    savedCasesTitle: 'जतन केलेले रुग्ण रेकॉर्ड्स (लोकल डेटाबेस)',
    noSavedCases: 'कोणतेही रेकॉर्ड सापडले नाहीत.',
    syncAllPending: 'सर्व प्रलंबित प्रकरणे सिंक करा',
    patientId: 'रुग्ण आयडी',
    vitals: 'व्हाइटल्स',
    date: 'तारीख व वेळ',

    // Emergency Dispatch
    dispatchTitle: 'आपत्कालीन ॲम्ब्युलन्स बुकिंग (108)',
    pickupLocation: 'पिक-अप ठिकाण: उपकेंद्र रामपूर',
    destination: 'गंतव्य: जिल्हा रुग्णालय (14 किमी)',
    ambulanceStatus: 'ॲम्ब्युलन्स WB-04-108 मार्गावर आहे',
    eta: 'अंदाजे वेळ: 12 मिनिटे',
    callMo: 'PHC वैद्यकीय अधिकाऱ्याला फोन करा',
    dispatchSuccess: 'आपत्कालीन वाहन यशस्वीरीत्या पाठवले!',

    // Symptoms
    symHeadache: 'तीव्र डोकेदुखी',
    symBpHigh: 'उच्च रक्तदाब (160/110 BP)',
    symBleeding: 'योनीतून रक्तस्राव',
    symSeizures: 'झटके / फिट येणे',
    symAbdominalPain: 'पोटाच्या वरच्या भागात तीव्र वेदना',
    symSwelling: 'चेहरा आणि हातांवर सूज',
    symBlurredVision: 'अस्पष्ट दिसणे',
  },
  te: {
    appTitle: 'మాతృ సురక్ష (మాతృ రక్ష)',
    subTitle: 'తల్లి సంరక్షణ / అత్యవసర మద్దతు',
    hackathonTag: 'AI SDG గ్లోబల్ హ్యాకథాన్ 2026',
    hackathonSub: 'తల్లి ఆరోగ్యం కోసం వినూత్న సాంకేతికత',
    offlineModeOn: 'ఆఫ్‌లైన్ మోడ్: ఆన్',
    offlineFirst: 'ఆఫ్‌లైన్ ఫస్ట్',
    simulateInternet: 'ఇంటర్నెట్ కనెక్షన్ సిమ్యులేట్ చేయండి',
    onlineConnected: 'ఆన్‌లైన్ (PHCకి అనుసంధానించబడింది)',
    selectLanguage: 'మీ భాషను ఎంచుకోండి',
    selectLanguageSubtitle: 'మీరు ఎంచుకున్న భాష యాప్ మరియు వాయిస్ మార్గదర్శకత్వానికి వర్తిస్తుంది.',
    next: 'తరువాత ->',

    // Dashboard Buttons
    newScreening: 'కొత్త పరీక్ష (New Screening)',
    savedCases: 'సేవ్ చేసిన కేసులు (Saved Cases)',
    maternalFirstAid: 'మాతృ ప్రథమ చికిత్స (First-Aid)',
    emergencyDispatch: 'అత్యవసర వాహనం (Emergency Dispatch)',

    // Bottom voice dock
    tapToSpeak: 'లక్షణాలు చెప్పడానికి మైక్ నొక్కండి / ప్రథమ చికిత్స వినడానికి స్పీకర్ నొక్కండి',
    listening: 'వింటోంది: [లక్షణం పేరు]...',
    listeningActive: 'మీ వాయిస్ వినబడుతోంది...',

    // First Aid
    firstAidTitle: 'ప్రథమ చికిత్స (First-Aid)',
    selectTopic: 'అత్యవసర అంశాన్ని ఎంచుకోండి',

    // New Screening Form
    patientDetails: 'గర్భిణీ స్త్రీ పరీక్ష ఫారమ్',
    patientName: 'రోగి పేరు',
    patientAge: 'వయస్సు (సంవత్సరాలు)',
    gestationalWeeks: 'గర్భధారణ వారాలు',
    bpSystolic: 'సిస్టోలిక్ బిపి (mmHg)',
    bpDiastolic: 'డయాస్టోలిక్ బిపి (mmHg)',
    hemoglobin: 'హీమోగ్లోబిన్ (Hb g/dL)',
    selectSymptoms: 'లక్షణాలను ఎంచుకోండి (వాయిస్ ద్వారా చెప్పవచ్చు):',
    calculateRisk: 'ప్రమాద స్థాయిని తనిఖీ చేయండి ->',

    // Risk Result Screen
    highRiskRed: 'అధిక ప్రమాదం (ఎరుపు / HIGH RISK)',
    moderateRiskYellow: 'మధ్యస్థ ప్రమాదం (పసుపు)',
    lowRiskGreen: 'తక్కువ ప్రమాదం / సాధారణం (ఆకుపచ్చ)',
    symptomsSummaryLabel: 'లక్షణాల సారాంశం:',
    directAction: 'నేరుగా చర్య (Direct Action)',
    viewImmediateActions: 'తక్షణ చర్యలను చూడండి',
    sendAlertToMO: 'వైద్య అధికారికి అలర్ట్ పంపండి',
    coordinateTransport: 'అంబులెన్స్ ని సమన్వయం చేయండి',
    readyToSync: 'సింక్ కోసం సిద్ధంగా ఉంది (Ready to Sync)',
    syncedToMO: 'వైద్య అధికారికి సింక్ చేయబడింది',

    // Modal
    immediateClinicalActions: 'తక్షణ వైద్య సూచనలు',
    close: 'మూసివేయి',

    // Saved Cases
    savedCasesTitle: 'సేవ్ చేసిన రోగి రికార్డులు (లోకల్ డేటాబేస్)',
    noSavedCases: 'ఏ రోగి రికార్డులు కనుగొనబడలేదు.',
    syncAllPending: 'అన్ని పెండింగ్ కేసులను సింక్ చేయండి',
    patientId: 'రోగి ID',
    vitals: 'వైటల్స్',
    date: 'తేదీ & సమయం',

    // Emergency Dispatch
    dispatchTitle: 'అత్యవసర అంబులెన్స్ బుకింగ్ (108)',
    pickupLocation: 'పికప్ స్థానం: సబ్-సెంటర్ రాంపూర్',
    destination: 'గమ్యస్థానం: జిల్లా ఆసుపత్రి (14 కి.మీ)',
    ambulanceStatus: 'అంబులెన్స్ WB-04-108 వస్తోంది',
    eta: 'అంచనా సమయం: 12 నిమిషాలు',
    callMo: 'PHC వైద్య అధికారికి కాల్ చేయండి',
    dispatchSuccess: 'అత్యవసర వాహనం విజయవంతంగా బుక్ చేయబడింది!',

    // Symptoms
    symHeadache: ' తీవ్రమైన తలనొప్పి',
    symBpHigh: 'అధిక రక్తపోటు (160/110 BP)',
    symBleeding: 'యోని నుండి రక్తస్రావం',
    symSeizures: 'ఫిట్స్ / మూర్ఛ',
    symAbdominalPain: 'కడుపు పైభాగంలో తీవ్రమైన నొప్పి',
    symSwelling: 'ముఖం మరియు చేతుల్లో వాపు',
    symBlurredVision: 'మసకబారిన చూపు',
  }
};

export const FIRST_AID_TOPICS: FirstAidTopic[] = [
  {
    id: 'hemorrhage',
    title: {
      en: '[Hemorrhage / Heavy Bleeding]',
      hi: '[रक्तस्राव / अत्यधिक ब्लीडिंग (Hemorrhage)]',
      mr: '[अति रक्तस्राव (Hemorrhage)]',
      te: '[అధిక రక్తస్రావం (Hemorrhage)]',
    },
    steps: [
      {
        stepNumber: 1,
        text: {
          en: 'Move to a safe, soft surface immediately. Keep calm and reassure the mother.',
          hi: 'महिला को तुरंत सुरक्षित, नरम सतह पर लेटाएं। महिला को शांत रखें और ढांढस बंधाएं।',
          mr: 'रुग्णाला ताबडतोब सुरक्षित, मऊ पृष्ठभागावर झोपवा. रुग्णाला धीर द्या.',
          te: 'బాధితురాలిని వెంటనే సురక్షితమైన, మెత్తటి ప్రదేశంలో పడుకోబెట్టండి. ప్రశాంతంగా ఉండండి.',
        },
        illustrationType: 'position'
      },
      {
        stepNumber: 2,
        text: {
          en: 'Position on the left side to optimize uterine and fetal blood flow.',
          hi: 'गर्भाशय और भ्रूण में रक्त प्रवाह बेहतर करने के लिए बाईं करवट लेटाएं (Left Side Position)।',
          mr: 'गर्भाशयातील रक्तप्रवाह सुरळीत राहण्यासाठी डाव्या कुशीवर झोपवा.',
          te: 'రక్తప్రసరణ మెరుగ్గా ఉండేలా ఎడమ వైపు తిప్పి పడుకోబెట్టండి.',
        },
        illustrationType: 'left_side'
      },
      {
        stepNumber: 3,
        text: {
          en: 'Ensure clear airway and elevate legs slightly if signs of shock (pale skin, rapid pulse) appear.',
          hi: 'श्वसन मार्ग (Airway) खुला रखें और यदि शॉक के लक्षण हों तो पैरों को थोड़ा ऊपर उठाएं।',
          mr: 'श्वसनमार्ग मोकळा ठेवा आणि शॉकची लक्षणे दिसल्यास पाय थोडे वर उचला.',
          te: 'గాలి ధారాళంగా ఆడేలా చూసుకోండి మరియు కాళ్ళను కాస్త పైకి ఉంచండి.',
        },
        illustrationType: 'airway'
      },
      {
        stepNumber: 4,
        text: {
          en: 'Apply clean sanitary pad to track blood loss. Do not insert anything into the vagina.',
          hi: 'रक्तस्राव को मापने के लिए साफ सैनिटरी पैड लगाएं। योनि के अंदर कुछ न डालें।',
          mr: 'रक्तस्राव तपासण्यासाठी स्वच्छ पॅड वापरा. आत काहीही घालू नका.',
          te: 'శుభ్రమైన ప్యాడ్ ఉంచండి. లోపల ఏమీ ఉంచవద్దు.',
        },
        illustrationType: 'pressure'
      },
      {
        stepNumber: 5,
        text: {
          en: 'Immediately initiate 108 Emergency Transport and alert PHC Medical Officer.',
          hi: 'तुरंत 108 एम्बुलेंस बुलाएं और प्राथमिक स्वास्थ्य केंद्र के डॉक्टर को सूचित करें।',
          mr: 'तात्काळ १०८ ॲम्ब्युलन्स बोलवा आणि डॉक्टरांना कळवा.',
          te: 'వెంటనే 108 అంబులెన్స్‌ని పిలిపించండి మరియు డాక్టర్‌కు తెలియజేయండి.',
        },
        illustrationType: 'warmth'
      }
    ]
  },
  {
    id: 'eclampsia',
    title: {
      en: '[Seizures / Eclampsia]',
      hi: '[दौरे / एक्लेम्पसिया (Seizures / Eclampsia)]',
      mr: '[झटके / एक्लॅम्पशिया (Seizures / Eclampsia)]',
      te: '[మూర్ఛ / ఫిట్స్ (Seizures / Eclampsia)]',
    },
    steps: [
      {
        stepNumber: 1,
        text: {
          en: 'Move to a safe, soft surface away from sharp objects to prevent physical trauma.',
          hi: 'चोट से बचाने के लिए महिला को तुरंत किसी भी नुकीली वस्तु से दूर नरम जगह पर रखें।',
          mr: 'इजा टाळण्यासाठी रुग्णाला धारदार वस्तूंपासून दूर मऊ जागी ठेवा.',
          te: 'గాయాలు కాకుండా పదునైన వస్తువులకు దూరంగా మెత్తటి స్థలంలో ఉంచండి.',
        },
        illustrationType: 'position'
      },
      {
        stepNumber: 2,
        text: {
          en: 'Position on the left side to prevent aspiration of vomit and maintain airway.',
          hi: 'उल्टी के फेफड़ों में जाने से रोकने के लिए महिला को तुरंत बाईं करवट लेटाएं।',
          mr: 'उलटी श्वासमार्गात जाऊ नये म्हणून डाव्या कुशीवर वळवून झोपवा.',
          te: 'వాంతులు ఊపిరితిత్తుల్లోకి పోకుండా ఎడమ వైపు తిప్పి ఉంచండి.',
        },
        illustrationType: 'left_side'
      },
      {
        stepNumber: 3,
        text: {
          en: 'Ensure clear airway. Do NOT restrain body movements or force anything between teeth.',
          hi: 'हवा आने दें। ऐंठन के दौरान हाथ-पैर जबरदस्ती न पकड़ें और मुंह में कुछ न डालें।',
          mr: 'श्वासमार्ग मोकळा ठेवा. दात घट्ट धरल्यास बळजबरीने तोंड उघडू नका.',
          te: 'శ్వాస తీసుకోవడానికి గాలి ఉంచండి. చేతులను బలవంతంగా పట్టుకోవద్దు.',
        },
        illustrationType: 'airway'
      },
      {
        stepNumber: 4,
        text: {
          en: 'Administer Magnesium Sulfate if trained by Medical Officer or prepare immediate referral.',
          hi: 'यदि डॉक्टर द्वारा प्रशिक्षित हैं तो मैग्नीशियम सल्फेट दें अन्यथा तुरंत अस्पताल रेफर करें।',
          mr: 'वैद्यकीय अधिकाऱ्यांच्या सूचनेनुसार आवश्यक औषधोपचार किंवा रेफरल तयार करा.',
          te: 'వైద్యుని సలహా మేరకు మందులు సిద్ధం చేయండి లేదా ఆసుపత్రికి పంపండి.',
        },
        illustrationType: 'labor'
      },
      {
        stepNumber: 5,
        text: {
          en: 'Monitor breathing and fetal responsiveness continuously until ambulance arrives.',
          hi: 'एम्बुलेंस आने तक सांस और बच्चे की हलचल पर लगातार नजर रखें।',
          mr: 'ॲम्ब्युलन्स येईपर्यंत श्वासोच्छवासावर लक्ष ठेवा.',
          te: 'అంబులెన్స్ వచ్చేవరకు శ్వాసను గమనిస్తూ ఉండండి.',
        },
        illustrationType: 'movements'
      }
    ]
  },
  {
    id: 'obstructed_labor',
    title: {
      en: '[Obstructed Labor]',
      hi: '[बाधित प्रसव / दर्द रुकना (Obstructed Labor)]',
      mr: '[अडकलेली प्रसूती (Obstructed Labor)]',
      te: '[అడ్డంకితో కూడిన ప్రసవం (Obstructed Labor)]',
    },
    steps: [
      {
        stepNumber: 1,
        text: {
          en: 'Keep mother upright or comfortably supported on left side. Do NOT force pushing.',
          hi: 'मां को आराम से बैठाएं या बाईं करवट लेटाएं। जबरदस्ती जोर लगाने को न कहें।',
          mr: 'मातेला डाव्या कुशीवर किंवा सोयीस्कर स्थितीत ठेवा. बळजबरीने जोर लावू देऊ नका.',
          te: 'తల్లిని ప్రశాంతంగా ఎడమ వైపు తిప్పి ఉంచండి. బలవంతంగా ముక్కవద్దు.',
        },
        illustrationType: 'position'
      },
      {
        stepNumber: 2,
        text: {
          en: 'Provide oral hydration (water or ORS) if conscious. Keep bladder empty.',
          hi: 'यदि होश में हो तो थोड़ा पानी या ओआरएस दें। पेशाब रोकने न दें।',
          mr: 'रुग्ण शुद्धीवर असल्यास पाणी किंवा ORS द्या.',
          te: 'స్పృహలో ఉంటే ద్రవపదార్థాలు లేదా ORS ఇవ్వండి.',
        },
        illustrationType: 'left_side'
      },
      {
        stepNumber: 3,
        text: {
          en: 'Check fetal movements and monitor uterine contractions duration and interval.',
          hi: 'गर्भ में बच्चे की हलचल और पेट में दर्द के समय व अंतराल को नोट करें।',
          mr: 'बाळाच्या हालचाली आणि वेदनांचा वेळ नोंदवा.',
          te: 'పిండం కదలికలు మరియు నొప్పి సమయాన్ని పరిశీలించండి.',
        },
        illustrationType: 'labor'
      },
      {
        stepNumber: 4,
        text: {
          en: 'Never massage abdomen or apply fundal pressure as it risks uterine rupture.',
          hi: 'पेट पर कभी भी मालिश या नीचे की तरफ दबाव न डालें, इससे गर्भाशय फटने का खतरा होता है।',
          mr: 'पोटावर चुकूनही दाब देऊ नका किंवा मालिश करू नका.',
          te: 'కడుపుపై ఎట్టి పరిస్థితుల్లోనూ వత్తవద్దు.',
        },
        illustrationType: 'pressure'
      },
      {
        stepNumber: 5,
        text: {
          en: 'Urgent referral required to Emergency Obstetric Care facility (FRU / District Hospital).',
          hi: 'सीजेरियन डिलीवरी हेतु तुरंत निकटतम रेफरल अस्पताल ले जाएं।',
          mr: 'तातडीने जिल्हा रुग्णालयात हलवा.',
          te: 'వెంటనే సమీపంలోని పెద్ద ఆసుపత్రికి తరలించండి.',
        },
        illustrationType: 'movements'
      }
    ]
  }
];
