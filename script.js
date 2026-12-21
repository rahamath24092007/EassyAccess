// ======================================
// EASYACCESS - MULTILINGUAL VOICE APP
// ======================================

let currentLanguage = "en-IN";
let selectedService = "";
let currentResponse = "Welcome to EasyAccess!";
let submissionCompleted = false;

const el = id => document.getElementById(id);

// ======================================
// SERVICE FORM FIELDS
// ======================================

const serviceForms = {
    health: ["name", "age", "phone", "address", "issue"],
    education: ["name", "age", "phone", "email", "course", "qualification"],
    government: ["name", "phone", "address", "certificate"],
    banking: ["name", "phone", "bank", "request"],
    public: ["name", "phone", "address", "request"],
    rural: ["name", "phone", "village", "land", "issue"]
};

const serviceKeys = [
    "health", "education", "government",
    "banking", "public", "rural"
];

const serviceEmoji = {
    health: "🏥",
    education: "🎓",
    government: "🏛️",
    banking: "🏦",
    public: "🏢",
    rural: "🌾"
};

// ======================================
// ALL LANGUAGE TRANSLATIONS
// ======================================

const translations = {

    "en-IN": {
        subtitle: "Smart Multilingual Voice Assistant",
        language: "Choose Language",
        welcome: "Welcome to EasyAccess!",
        welcomeText: "Access essential services easily using your voice.",
        assistant: "Voice Assistant",
        assistantHint: "Press the microphone and speak.",
        start: "🎤 Start Speaking",
        response: "🔊 Speak Response",
        services: "Choose Your Service",
        serviceNames: {
            health: "Healthcare",
            education: "Education",
            government: "Government Services",
            banking: "Banking",
            public: "Public Services",
            rural: "Rural Services"
        },
        descriptions: {
            health: "Request healthcare-related assistance.",
            education: "Access educational support and information.",
            government: "Request government certificates and services.",
            banking: "Get assistance with banking services.",
            public: "Request public service assistance.",
            rural: "Access rural development services."
        },
        form: "Service Request Form",
        speakAll: "🎤 Speak All Details",
        formHint: "Speak your details to fill the form automatically.",
        speakField: "🎤 Speak",
        review: "Review Application",
        confirmation: "Review Your Application",
        confirmationHint: "Check your details before submitting.",
        edit: "✏️ Edit Details",
        confirm: "✅ Confirm Submission",
        editHint: "You can now correct your details.",
        reviewHint: "Check your details. You can edit before submitting.",
        submitted: "Application submitted successfully!",
        footer: "EasyAccess - Making Services Accessible to Everyone",
        listening: "Listening...",
        notUnderstood: "Sorry, I could not understand. Please try again.",
        notSupported: "Voice recognition is not supported in this browser.",
        casualHello: "Hello! Welcome to EasyAccess. How can I help you?",
        casualThanks: "You are welcome!",
        casualHelp: "Choose one of the six services to get started.",
        casualUnknown: "Please tell me which service you need.",
        fields: {
            name: "Full Name",
            age: "Age",
            phone: "Phone Number",
            address: "Address",
            issue: "Describe Your Issue",
            email: "Email Address",
            course: "Course",
            qualification: "Qualification",
            certificate: "Certificate Required",
            bank: "Bank Name",
            request: "Request Details",
            village: "Village",
            land: "Land Details"
        },
        phoneHint: "Enter 10-digit phone number"
    },

    "ml-IN": {
        subtitle: "ബഹുഭാഷാ സ്മാർട്ട് ശബ്ദ സഹായി",
        language: "ഭാഷ തിരഞ്ഞെടുക്കുക",
        welcome: "EasyAccess ലേക്ക് സ്വാഗതം!",
        welcomeText: "നിങ്ങളുടെ ശബ്ദം ഉപയോഗിച്ച് ആവശ്യമായ സേവനങ്ങൾ നേടുക.",
        assistant: "ശബ്ദ സഹായി",
        assistantHint: "മൈക്രോഫോൺ അമർത്തി സംസാരിക്കുക.",
        start: "🎤 സംസാരിക്കുക",
        response: "🔊 മറുപടി കേൾക്കുക",
        services: "നിങ്ങളുടെ സേവനം തിരഞ്ഞെടുക്കുക",
        serviceNames: {
            health: "ആരോഗ്യ സേവനം",
            education: "വിദ്യാഭ്യാസം",
            government: "സർക്കാർ സേവനങ്ങൾ",
            banking: "ബാങ്കിംഗ്",
            public: "പൊതു സേവനങ്ങൾ",
            rural: "ഗ്രാമീണ സേവനങ്ങൾ"
        },
        descriptions: {
            health: "ആരോഗ്യവുമായി ബന്ധപ്പെട്ട സഹായം അഭ്യർത്ഥിക്കുക.",
            education: "വിദ്യാഭ്യാസ സഹായവും വിവരങ്ങളും നേടുക.",
            government: "സർക്കാർ സർട്ടിഫിക്കറ്റുകളും സേവനങ്ങളും അഭ്യർത്ഥിക്കുക.",
            banking: "ബാങ്കിംഗ് സേവനങ്ങളിൽ സഹായം നേടുക.",
            public: "പൊതു സേവനങ്ങൾക്കായി അപേക്ഷിക്കുക.",
            rural: "ഗ്രാമീണ വികസന സേവനങ്ങൾ നേടുക."
        },
        form: "സേവന അപേക്ഷാ ഫോം",
        speakAll: "🎤 എല്ലാ വിവരങ്ങളും പറയുക",
        formHint: "നിങ്ങളുടെ വിവരങ്ങൾ പറഞ്ഞ് ഫോം പൂരിപ്പിക്കുക.",
        speakField: "🎤 പറയുക",
        review: "അപേക്ഷ പരിശോധിക്കുക",
        confirmation: "നിങ്ങളുടെ അപേക്ഷ പരിശോധിക്കുക",
        confirmationHint: "സമർപ്പിക്കുന്നതിന് മുമ്പ് വിവരങ്ങൾ പരിശോധിക്കുക.",
        edit: "✏️ വിവരങ്ങൾ തിരുത്തുക",
        confirm: "✅ അപേക്ഷ സമർപ്പിക്കുക",
        editHint: "ഇപ്പോൾ നിങ്ങളുടെ വിവരങ്ങൾ തിരുത്താം.",
        reviewHint: "വിവരങ്ങൾ പരിശോധിക്കുക. സമർപ്പിക്കുന്നതിന് മുമ്പ് തിരുത്താം.",
        submitted: "അപേക്ഷ വിജയകരമായി സമർപ്പിച്ചു!",
        footer: "EasyAccess - എല്ലാവർക്കും സേവനങ്ങൾ എളുപ്പത്തിൽ",
        listening: "കേൾക്കുന്നു...",
        notUnderstood: "മനസ്സിലായില്ല. വീണ്ടും ശ്രമിക്കുക.",
        notSupported: "ഈ ബ്രൗസറിൽ വോയ്സ് തിരിച്ചറിയൽ ലഭ്യമല്ല.",
        casualHello: "നമസ്കാരം! EasyAccess ലേക്ക് സ്വാഗതം. എങ്ങനെ സഹായിക്കാം?",
        casualThanks: "സ്വാഗതം!",
        casualHelp: "ആരംഭിക്കാൻ ആറ് സേവനങ്ങളിൽ ഒന്ന് തിരഞ്ഞെടുക്കുക.",
        casualUnknown: "നിങ്ങൾക്ക് ഏത് സേവനമാണ് ആവശ്യമെന്ന് പറയുക.",
        fields: {
            name: "പൂർണ്ണ പേര്",
            age: "പ്രായം",
            phone: "ഫോൺ നമ്പർ",
            address: "വിലാസം",
            issue: "പ്രശ്നം വിവരിക്കുക",
            email: "ഇമെയിൽ വിലാസം",
            course: "കോഴ്സ്",
            qualification: "വിദ്യാഭ്യാസ യോഗ്യത",
            certificate: "ആവശ്യമായ സർട്ടിഫിക്കറ്റ്",
            bank: "ബാങ്കിന്റെ പേര്",
            request: "അപേക്ഷയുടെ വിശദാംശങ്ങൾ",
            village: "ഗ്രാമം",
            land: "ഭൂമിയുടെ വിവരങ്ങൾ"
        },
        phoneHint: "10 അക്ക ഫോൺ നമ്പർ നൽകുക"
    },

    "ta-IN": {
        subtitle: "பல்மொழி குரல் உதவியாளர்",
        language: "மொழியைத் தேர்ந்தெடுக்கவும்",
        welcome: "EasyAccess க்கு வரவேற்கிறோம்!",
        welcomeText: "உங்கள் குரல் மூலம் அத்தியாவசிய சேவைகளைப் பெறுங்கள்.",
        assistant: "குரல் உதவியாளர்",
        assistantHint: "மைக்ரோஃபோனை அழுத்திப் பேசுங்கள்.",
        start: "🎤 பேசத் தொடங்குங்கள்",
        response: "🔊 பதிலைக் கேளுங்கள்",
        services: "உங்கள் சேவையைத் தேர்ந்தெடுக்கவும்",
        serviceNames: {
            health: "மருத்துவ சேவை",
            education: "கல்வி",
            government: "அரசு சேவைகள்",
            banking: "வங்கி சேவைகள்",
            public: "பொது சேவைகள்",
            rural: "கிராமப்புற சேவைகள்"
        },
        descriptions: {
            health: "மருத்துவ உதவியைக் கோருங்கள்.",
            education: "கல்வி உதவி மற்றும் தகவல்களைப் பெறுங்கள்.",
            government: "அரசு சான்றிதழ்கள் மற்றும் சேவைகளைக் கோருங்கள்.",
            banking: "வங்கி சேவைகளில் உதவி பெறுங்கள்.",
            public: "பொது சேவைகளுக்கு விண்ணப்பிக்கவும்.",
            rural: "கிராமப்புற வளர்ச்சி சேவைகளைப் பெறுங்கள்."
        },
        form: "சேவை விண்ணப்பப் படிவம்",
        speakAll: "🎤 அனைத்து விவரங்களையும் கூறுங்கள்",
        formHint: "உங்கள் விவரங்களைச் சொல்லி படிவத்தை நிரப்புங்கள்.",
        speakField: "🎤 பேசுங்கள்",
        review: "விண்ணப்பத்தைச் சரிபார்க்கவும்",
        confirmation: "உங்கள் விண்ணப்பத்தைச் சரிபார்க்கவும்",
        confirmationHint: "சமர்ப்பிக்கும் முன் விவரங்களைச் சரிபார்க்கவும்.",
        edit: "✏️ விவரங்களைத் திருத்தவும்",
        confirm: "✅ விண்ணப்பத்தைச் சமர்ப்பிக்கவும்",
        editHint: "இப்போது உங்கள் விவரங்களைத் திருத்தலாம்.",
        reviewHint: "விவரங்களைச் சரிபார்க்கவும். சமர்ப்பிக்கும் முன் திருத்தலாம்.",
        submitted: "விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
        footer: "EasyAccess - அனைவருக்கும் எளிதான சேவைகள்",
        listening: "கேட்கிறது...",
        notUnderstood: "புரியவில்லை. மீண்டும் முயற்சிக்கவும்.",
        notSupported: "இந்த உலாவியில் குரல் வசதி இல்லை.",
        casualHello: "வணக்கம்! EasyAccess க்கு வரவேற்கிறோம். எப்படி உதவலாம்?",
        casualThanks: "நன்றி!",
        casualHelp: "தொடங்க ஆறு சேவைகளில் ஒன்றைத் தேர்ந்தெடுக்கவும்.",
        casualUnknown: "உங்களுக்கு எந்த சேவை தேவை என்று கூறுங்கள்.",
        fields: {
            name: "முழு பெயர்",
            age: "வயது",
            phone: "தொலைபேசி எண்",
            address: "முகவரி",
            issue: "பிரச்சினையை விவரிக்கவும்",
            email: "மின்னஞ்சல் முகவரி",
            course: "பாடநெறி",
            qualification: "கல்வித் தகுதி",
            certificate: "தேவையான சான்றிதழ்",
            bank: "வங்கியின் பெயர்",
            request: "கோரிக்கை விவரங்கள்",
            village: "கிராமம்",
            land: "நில விவரங்கள்"
        },
        phoneHint: "10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்"
    },

    "hi-IN": {
        subtitle: "स्मार्ट बहुभाषी आवाज़ सहायक",
        language: "भाषा चुनें",
        welcome: "EasyAccess में आपका स्वागत है!",
        welcomeText: "अपनी आवाज़ से आवश्यक सेवाओं का उपयोग करें।",
        assistant: "आवाज़ सहायक",
        assistantHint: "माइक्रोफ़ोन दबाकर बोलें।",
        start: "🎤 बोलना शुरू करें",
        response: "🔊 जवाब सुनें",
        services: "अपनी सेवा चुनें",
        serviceNames: {
            health: "स्वास्थ्य सेवा",
            education: "शिक्षा",
            government: "सरकारी सेवाएँ",
            banking: "बैंकिंग",
            public: "सार्वजनिक सेवाएँ",
            rural: "ग्रामीण सेवाएँ"
        },
        descriptions: {
            health: "स्वास्थ्य संबंधी सहायता का अनुरोध करें।",
            education: "शिक्षा सहायता और जानकारी प्राप्त करें।",
            government: "सरकारी प्रमाणपत्र और सेवाओं का अनुरोध करें।",
            banking: "बैंकिंग सेवाओं में सहायता प्राप्त करें।",
            public: "सार्वजनिक सेवाओं के लिए अनुरोध करें।",
            rural: "ग्रामीण विकास सेवाओं का उपयोग करें।"
        },
        form: "सेवा आवेदन फॉर्म",
        speakAll: "🎤 सभी जानकारी बोलें",
        formHint: "अपनी जानकारी बोलकर फॉर्म भरें।",
        speakField: "🎤 बोलें",
        review: "आवेदन की जाँच करें",
        confirmation: "अपने आवेदन की जाँच करें",
        confirmationHint: "जमा करने से पहले जानकारी जाँचें।",
        edit: "✏️ जानकारी बदलें",
        confirm: "✅ आवेदन जमा करें",
        editHint: "अब आप अपनी जानकारी बदल सकते हैं।",
        reviewHint: "जानकारी जाँचें। जमा करने से पहले बदलाव कर सकते हैं।",
        submitted: "आवेदन सफलतापूर्वक जमा हुआ!",
        footer: "EasyAccess - सभी के लिए आसान सेवाएँ",
        listening: "सुन रहा है...",
        notUnderstood: "समझ नहीं आया। कृपया फिर कोशिश करें।",
        notSupported: "इस ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है।",
        casualHello: "नमस्ते! EasyAccess में आपका स्वागत है। मैं कैसे मदद कर सकता हूँ?",
        casualThanks: "आपका स्वागत है!",
        casualHelp: "शुरू करने के लिए छह सेवाओं में से एक चुनें।",
        casualUnknown: "कृपया बताएं कि आपको कौन सी सेवा चाहिए।",
        fields: {
            name: "पूरा नाम",
            age: "आयु",
            phone: "फोन नंबर",
            address: "पता",
            issue: "अपनी समस्या बताएं",
            email: "ईमेल पता",
            course: "कोर्स",
            qualification: "शैक्षणिक योग्यता",
            certificate: "आवश्यक प्रमाणपत्र",
            bank: "बैंक का नाम",
            request: "अनुरोध का विवरण",
            village: "गाँव",
            land: "भूमि का विवरण"
        },
        phoneHint: "10 अंकों का फोन नंबर दर्ज करें"
    },

    "te-IN": {
        subtitle: "బహుభాషా స్మార్ట్ వాయిస్ సహాయకుడు",
        language: "భాషను ఎంచుకోండి",
        welcome: "EasyAccess కు స్వాగతం!",
        welcomeText: "మీ వాయిస్ ద్వారా అవసరమైన సేవలను పొందండి.",
        assistant: "వాయిస్ సహాయకుడు",
        assistantHint: "మైక్రోఫోన్ నొక్కి మాట్లాడండి.",
        start: "🎤 మాట్లాడటం ప్రారంభించండి",
        response: "🔊 సమాధానం వినండి",
        services: "మీ సేవను ఎంచుకోండి",
        serviceNames: {
            health: "ఆరోగ్య సేవలు",
            education: "విద్య",
            government: "ప్రభుత్వ సేవలు",
            banking: "బ్యాంకింగ్",
            public: "ప్రజా సేవలు",
            rural: "గ్రామీణ సేవలు"
        },
        descriptions: {
            health: "ఆరోగ్య సహాయం కోసం అభ్యర్థించండి.",
            education: "విద్యా సహాయం మరియు సమాచారాన్ని పొందండి.",
            government: "ప్రభుత్వ సర్టిఫికెట్లు మరియు సేవలను అభ్యర్థించండి.",
            banking: "బ్యాంకింగ్ సేవల్లో సహాయం పొందండి.",
            public: "ప్రజా సేవల కోసం అభ్యర్థించండి.",
            rural: "గ్రామీణ అభివృద్ధి సేవలను పొందండి."
        },
        form: "సేవా దరఖాస్తు ఫారం",
        speakAll: "🎤 అన్ని వివరాలను చెప్పండి",
        formHint: "మీ వివరాలను చెప్పి ఫారమ్ నింపండి.",
        speakField: "🎤 మాట్లాడండి",
        review: "దరఖాస్తును పరిశీలించండి",
        confirmation: "మీ దరఖాస్తును పరిశీలించండి",
        confirmationHint: "సమర్పించే ముందు వివరాలను తనిఖీ చేయండి.",
        edit: "✏️ వివరాలను మార్చండి",
        confirm: "✅ దరఖాస్తును సమర్పించండి",
        editHint: "ఇప్పుడు మీ వివరాలను సరిచేయవచ్చు.",
        reviewHint: "వివరాలను తనిఖీ చేయండి. సమర్పించే ముందు మార్చవచ్చు.",
        submitted: "దరఖాస్తు విజయవంతంగా సమర్పించబడింది!",
        footer: "EasyAccess - అందరికీ సులభమైన సేవలు",
        listening: "వింటోంది...",
        notUnderstood: "అర్థం కాలేదు. మళ్లీ ప్రయత్నించండి.",
        notSupported: "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు.",
        casualHello: "నమస్కారం! EasyAccess కు స్వాగతం. నేను ఎలా సహాయపడగలను?",
        casualThanks: "మీకు స్వాగతం!",
        casualHelp: "ప్రారంభించడానికి ఆరు సేవల్లో ఒకదాన్ని ఎంచుకోండి.",
        casualUnknown: "మీకు ఏ సేవ అవసరమో చెప్పండి.",
        fields: {
            name: "పూర్తి పేరు",
            age: "వయస్సు",
            phone: "ఫోన్ నంబర్",
            address: "చిరునామా",
            issue: "సమస్యను వివరించండి",
            email: "ఈమెయిల్ చిరునామా",
            course: "కోర్సు",
            qualification: "విద్యార్హత",
            certificate: "అవసరమైన సర్టిఫికేట్",
            bank: "బ్యాంకు పేరు",
            request: "అభ్యర్థన వివరాలు",
            village: "గ్రామం",
            land: "భూమి వివరాలు"
        },
        phoneHint: "10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి"
    },

    "kn-IN": {
        subtitle: "ಬಹುಭಾಷಾ ಸ್ಮಾರ್ಟ್ ಧ್ವನಿ ಸಹಾಯಕ",
        language: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        welcome: "EasyAccess ಗೆ ಸ್ವಾಗತ!",
        welcomeText: "ನಿಮ್ಮ ಧ್ವನಿಯ ಮೂಲಕ ಅಗತ್ಯ ಸೇವೆಗಳನ್ನು ಪಡೆಯಿರಿ.",
        assistant: "ಧ್ವನಿ ಸಹಾಯಕ",
        assistantHint: "ಮೈಕ್ರೊಫೋನ್ ಒತ್ತಿ ಮಾತನಾಡಿ.",
        start: "🎤 ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ",
        response: "🔊 ಉತ್ತರವನ್ನು ಕೇಳಿ",
        services: "ನಿಮ್ಮ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        serviceNames: {
            health: "ಆರೋಗ್ಯ ಸೇವೆ",
            education: "ಶಿಕ್ಷಣ",
            government: "ಸರ್ಕಾರಿ ಸೇವೆಗಳು",
            banking: "ಬ್ಯಾಂಕಿಂಗ್",
            public: "ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು",
            rural: "ಗ್ರಾಮೀಣ ಸೇವೆಗಳು"
        },
        descriptions: {
            health: "ಆರೋಗ್ಯ ಸಹಾಯವನ್ನು ವಿನಂತಿಸಿ.",
            education: "ಶೈಕ್ಷಣಿಕ ಸಹಾಯ ಮತ್ತು ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಿರಿ.",
            government: "ಸರ್ಕಾರಿ ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಸೇವೆಗಳನ್ನು ವಿನಂತಿಸಿ.",
            banking: "ಬ್ಯಾಂಕಿಂಗ್ ಸೇವೆಗಳಲ್ಲಿ ಸಹಾಯ ಪಡೆಯಿರಿ.",
            public: "ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಿಗೆ ವಿನಂತಿಸಿ.",
            rural: "ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿ ಸೇವೆಗಳನ್ನು ಪಡೆಯಿರಿ."
        },
        form: "ಸೇವಾ ಅರ್ಜಿ ನಮೂನೆ",
        speakAll: "🎤 ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಹೇಳಿ",
        formHint: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಹೇಳಿ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ.",
        speakField: "🎤 ಮಾತನಾಡಿ",
        review: "ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        confirmation: "ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        confirmationHint: "ಸಲ್ಲಿಸುವ ಮೊದಲು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        edit: "✏️ ವಿವರಗಳನ್ನು ಬದಲಾಯಿಸಿ",
        confirm: "✅ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ",
        editHint: "ಈಗ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ತಿದ್ದಬಹುದು.",
        reviewHint: "ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಸಲ್ಲಿಸುವ ಮೊದಲು ಬದಲಾಯಿಸಬಹುದು.",
        submitted: "ಅರ್ಜಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
        footer: "EasyAccess - ಎಲ್ಲರಿಗೂ ಸುಲಭವಾದ ಸೇವೆಗಳು",
        listening: "ಕೇಳುತ್ತಿದೆ...",
        notUnderstood: "ಅರ್ಥವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        notSupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ.",
        casualHello: "ನಮಸ್ಕಾರ! EasyAccess ಗೆ ಸ್ವಾಗತ. ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
        casualThanks: "ಸ್ವಾಗತ!",
        casualHelp: "ಪ್ರಾರಂಭಿಸಲು ಆರು ಸೇವೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        casualUnknown: "ನಿಮಗೆ ಯಾವ ಸೇವೆ ಬೇಕು ಎಂದು ತಿಳಿಸಿ.",
        fields: {
            name: "ಪೂರ್ಣ ಹೆಸರು",
            age: "ವಯಸ್ಸು",
            phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
            address: "ವಿಳಾಸ",
            issue: "ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ",
            email: "ಇಮೇಲ್ ವಿಳಾಸ",
            course: "ಕೋರ್ಸ್",
            qualification: "ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ",
            certificate: "ಅಗತ್ಯವಿರುವ ಪ್ರಮಾಣಪತ್ರ",
            bank: "ಬ್ಯಾಂಕ್ ಹೆಸರು",
            request: "ವಿನಂತಿಯ ವಿವರಗಳು",
            village: "ಗ್ರಾಮ",
            land: "ಭೂಮಿಯ ವಿವರಗಳು"
        },
        phoneHint: "10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ"
    }
};

// ======================================
// HELPER
// ======================================

function t() {
    return translations[currentLanguage];
}

function setText(id, value) {
    const element = el(id);
    if (element) element.textContent = value;
}

// ======================================
// CHANGE THE WHOLE APP LANGUAGE
// ======================================

function changeLanguage() {
    currentLanguage = el("language").value;

    const lang = t();

    document.documentElement.lang = currentLanguage.split("-")[0];

    setText("headerSubtitle", lang.subtitle);
    setText("languageLabel", lang.language);
    setText("welcomeTitle", lang.welcome);
    setText("welcomeText", lang.welcomeText);
    setText("assistantHeading", lang.assistant);
    setText("assistantText", lang.assistantHint);
    setText("startSpeakingBtn", lang.start);
    setText("speakResponseBtn", lang.response);
    setText("servicesHeading", lang.services);
    setText("formHeading", lang.form);
    setText("speakAllBtn", lang.speakAll);
    setText("formVoiceStatus", lang.formHint);
    setText("reviewButton", lang.review);
    setText("confirmationHeading", lang.confirmation);
    setText("confirmationHint", lang.confirmationHint);
    setText("editButton", lang.edit);
    setText("confirmButton", lang.confirm);
    setText("footerText", lang.footer);

    document.querySelectorAll("[data-service]").forEach(button => {
        const key = button.dataset.service;
        button.textContent =
            serviceEmoji[key] + " " + lang.serviceNames[key];
    });

    // Update current service without removing entered information.
    if (selectedService) {
        setText("serviceTitle", lang.serviceNames[selectedService]);
        setText("serviceDescription", lang.descriptions[selectedService]);

        updateFormLabels();

        if (!el("confirmationPanel").hidden) {
            showReview();
        }
    }

    // Keep the completed submission screen stable.
    if (submissionCompleted) {
        el("confirmButton").disabled = true;
    }
}

// ======================================
// SPEECH OUTPUT
// ======================================

function speakResult(message) {
    currentResponse = message;

    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = currentLanguage;
    utterance.rate = 0.9;

    window.speechSynthesis.speak(utterance);
}

// ======================================
// SPEECH RECOGNITION
// ======================================

function createRecognition(onText) {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert(t().notSupported);
        return null;
    }

    const rec = new SpeechRecognition();

    rec.lang = currentLanguage;
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = event => {
        const transcript = event.results[0][0].transcript;
        onText(transcript);
    };

    rec.onerror = () => {
        setText("assistantText", t().notUnderstood);
        setText("formVoiceStatus", t().notUnderstood);
    };

    return rec;
}

// ======================================
// GENERAL VOICE ASSISTANT
// ======================================

function startListening() {
    const rec = createRecognition(findService);

    if (!rec) return;

    setText("assistantText", t().listening);

    try {
        rec.start();
    } catch (error) {
        setText("assistantText", t().notUnderstood);
    }
}

function findService(spokenText) {
    const text = spokenText.toLowerCase();

    const keywords = {
        health: [
            "health", "hospital", "medical", "healthcare",
            "ആരോഗ്യ", "மருத்துவ", "स्वास्थ्य",
            "ఆరోగ్య", "ಆರೋಗ್ಯ"
        ],
        education: [
            "education", "school", "college", "study",
            "വിദ്യാഭ്യാസ", "கல்வி", "शिक्षा",
            "విద్య", "ಶಿಕ್ಷಣ"
        ],
        government: [
            "government", "certificate", "document",
            "സർക്കാർ", "സർട്ടിഫിക്കറ്റ്",
            "அரசு", "सरकारी", "ప్రభుత్వ", "ಸರ್ಕಾರಿ"
        ],
        banking: [
            "bank", "banking", "account",
            "ബാങ്ക്", "வங்கி", "बैंक",
            "బ్యాంక్", "ಬ್ಯಾಂಕ್"
        ],
        public: [
            "public", "water", "electricity",
            "പൊതു", "വെള്ളം", "மின்சாரம்",
            "सार्वजनिक", "నీరు", "ಸಾರ್ವಜನಿಕ"
        ],
        rural: [
            "rural", "village", "agriculture", "farm",
            "ഗ്രാമം", "கிராமம்", "गाँव",
            "గ్రామం", "ಗ್ರಾಮ"
        ]
    };

    for (const service in keywords) {
        if (keywords[service].some(word => text.includes(word))) {
            openService(service);
            speakResult(t().serviceNames[service]);
            return;
        }
    }

    if (/hello|hi|hey|നമസ്കാരം|வணக்கம்|नमस्ते|నమస్కారం|ನಮಸ್ಕಾರ/i.test(text)) {
        speakResult(t().casualHello);
    } else if (/thank|നന്ദി|நன்றி|धन्यवाद|ధన్యవాదాలు|ಧನ್ಯವಾದ/i.test(text)) {
        speakResult(t().casualThanks);
    } else if (/help|സഹായം|உதவி|मदद|సహాయం|ಸಹಾಯ/i.test(text)) {
        speakResult(t().casualHelp);
    } else {
        speakResult(t().casualUnknown);
    }
}

// ======================================
// OPEN SERVICE AND CREATE FORM
// ======================================

function openService(service) {
    if (submissionCompleted) {
        alert(t().submitted);
        return;
    }

    selectedService = service;

    el("infoSection").hidden = false;
    el("formSection").hidden = false;
    el("confirmationPanel").hidden = true;

    setText("serviceTitle", t().serviceNames[service]);
    setText("serviceDescription", t().descriptions[service]);

    el("formFields").innerHTML = "";

    serviceForms[service].forEach(field => {
        const group = document.createElement("div");
        group.className = "form-group";

        const label = document.createElement("label");
        label.htmlFor = "easyaccess_" + field;
        label.textContent = t().fields[field];

        let input;

        if (["address", "issue", "request", "land"].includes(field)) {
            input = document.createElement("textarea");
        } else {
            input = document.createElement("input");
        }

        input.id = "easyaccess_" + field;
        input.name = field;
        input.required = true;

        if (field === "phone") {
            input.type = "tel";
            input.pattern = "[0-9]{10}";
            input.maxLength = 10;
            input.placeholder = t().phoneHint;
        } else if (field === "age") {
            input.type = "number";
            input.min = "1";
            input.max = "120";
        } else if (field === "email") {
            input.type = "email";
        } else {
            input.type = "text";
        }

        const mic = document.createElement("button");
        mic.type = "button";
        mic.className = "field-mic";
        mic.textContent = t().speakField;
        mic.addEventListener("click", () => listenForField(field));

        group.appendChild(label);
        group.appendChild(input);
        group.appendChild(mic);

        el("formFields").appendChild(group);
    });

    setText("formVoiceStatus", t().formHint);
    setText("formMessage", "");
}

// ======================================
// UPDATE FORM LABELS WITHOUT CLEARING DATA
// ======================================

function updateFormLabels() {
    if (!selectedService) return;

    serviceForms[selectedService].forEach(field => {
        const label = document.querySelector(
            `label[for="easyaccess_${field}"]`
        );

        if (label) {
            label.textContent = t().fields[field];
        }
    });

    document.querySelectorAll(".field-mic").forEach(button => {
        button.textContent = t().speakField;
    });

    const phone = el("easyaccess_phone");

    if (phone) {
        phone.placeholder = t().phoneHint;
    }
}

// ======================================
// VOICE FORM FILLING
// ======================================

function startFormListening() {
    const rec = createRecognition(spokenText => {
        fillFormAutomatically(spokenText);
    });

    if (!rec) return;

    setText("formVoiceStatus", t().listening);

    try {
        rec.start();
    } catch (error) {
        setText("formVoiceStatus", t().notUnderstood);
    }
}

function fillFormAutomatically(spokenText) {
    if (!selectedService) return;

    const fields = serviceForms[selectedService];

    // Use English field names as voice markers.
    const markers = {
        name: ["name"],
        age: ["age"],
        phone: ["phone", "phone number"],
        address: ["address"],
        issue: ["issue", "problem"],
        email: ["email"],
        course: ["course"],
        qualification: ["qualification"],
        certificate: ["certificate"],
        bank: ["bank"],
        request: ["request"],
        village: ["village"],
        land: ["land"]
    };

    const lowerText = spokenText.toLowerCase();

    const found = [];

    fields.forEach(field => {
        markers[field].forEach(marker => {
            const index = lowerText.indexOf(marker);

            if (index !== -1) {
                found.push({
                    field,
                    index,
                    end: index + marker.length
                });
            }
        });
    });

    found.sort((a, b) => a.index - b.index);

    found.forEach((item, index) => {
        const next = found[index + 1];

        const end = next ? next.index : spokenText.length;

        let value = spokenText.substring(item.end, end);
        value = value.replace(/^[\s,:-]+/, "").trim();

        const input = el("easyaccess_" + item.field);

        if (input && value) {
            input.value = value;
        }
    });

    const phoneMatch = spokenText.match(/\b[6-9]\d{9}\b/);

    if (phoneMatch && el("easyaccess_phone")) {
        el("easyaccess_phone").value = phoneMatch[0];
    }

    setText("formVoiceStatus", t().formHint);
}

// ======================================
// SPEAK INDIVIDUAL FIELD
// ======================================

function listenForField(field) {
    const rec = createRecognition(transcript => {
        const input = el("easyaccess_" + field);

        if (!input) return;

        if (field === "phone") {
            const digits = transcript.replace(/\D/g, "");
            input.value = digits.slice(-10);
        } else {
            input.value = transcript;
        }

        setText(
            "formVoiceStatus",
            t().fields[field] + " updated."
        );
    });

    if (!rec) return;

    setText("formVoiceStatus", t().listening);

    try {
        rec.start();
    } catch (error) {
        setText("formVoiceStatus", t().notUnderstood);
    }
}

// ======================================
// TWIST 15.5 - REVIEW BEFORE SUBMISSION
// ======================================

el("serviceForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (submissionCompleted) return;

    if (!this.reportValidity()) return;

    showReview();
});

// ======================================
// DISPLAY FORM DETAILS
// ======================================

function showReview() {
    const review = el("reviewDetails");

    review.innerHTML = "";

    const formFields = el("serviceForm").querySelectorAll(
        "input, textarea"
    );

    // Display selected service.
    const serviceItem = document.createElement("p");
    const serviceStrong = document.createElement("strong");

    serviceStrong.textContent = t().services + ": ";

    serviceItem.appendChild(serviceStrong);
    serviceItem.appendChild(
        document.createTextNode(t().serviceNames[selectedService])
    );

    review.appendChild(serviceItem);

    formFields.forEach(field => {
        const item = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = t().fields[field.name] + ": ";

        item.appendChild(strong);
        item.appendChild(
            document.createTextNode(field.value)
        );

        review.appendChild(item);
    });

    el("formSection").hidden = true;
    el("confirmationPanel").hidden = false;

    setText("confirmationHeading", t().confirmation);
    setText("confirmationHint", t().confirmationHint);
    setText("editButton", t().edit);
    setText("confirmButton", t().confirm);
    setText("confirmationStatus", t().reviewHint);

    if (submissionCompleted) {
        el("confirmButton").disabled = true;
    }
}

// ======================================
// EDIT DETAILS - TWIST 15.5
// ======================================

function editDetails() {
    if (submissionCompleted) return;

    el("confirmationPanel").hidden = true;
    el("formSection").hidden = false;

    setText("formVoiceStatus", t().editHint);

    // Existing form details remain unchanged.
}

// ======================================
// CONFIRM AND SUBMIT ONLY ONCE
// ======================================

function confirmSubmission() {
    if (submissionCompleted) return;

    const form = el("serviceForm");

    if (!form.reportValidity()) {
        el("confirmationPanel").hidden = true;
        el("formSection").hidden = false;
        return;
    }

    submissionCompleted = true;

    el("confirmButton").disabled = true;

    setText("confirmationStatus", t().submitted);
    setText("formMessage", t().submitted);

    speakResult(t().submitted);

    // Frontend demonstration only.
    // No real service provider receives this application.
    const application = {
        service: selectedService,
        details: Object.fromEntries(
            new FormData(form).entries()
        )
    };

    console.log("EasyAccess demo submission:", application);
}

// ======================================
// INITIALIZE APPLICATION
// ======================================

window.addEventListener("DOMContentLoaded", () => {
    changeLanguage();
});