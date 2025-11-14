import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.modules": "Modules",
      "nav.history": "History",
      "nav.logout": "Logout",
      "nav.login": "Login",
      
      // Landing Page
      "landing.title": "AgriVista",
      "landing.subtitle": "Smart Crop Planning and Advisory System Using AI–ML",
      "landing.description": "Harness the power of AI to make informed decisions about crop selection, yield prediction, and fertilizer management.",
      "landing.getStarted": "Get Started",
      "landing.features.title": "Smart Farming Features",
      "landing.features.crop": "Crop Recommendation",
      "landing.features.cropDesc": "Get AI-powered crop suggestions based on soil and climate data",
      "landing.features.yield": "Yield Prediction",
      "landing.features.yieldDesc": "Predict your crop yield with machine learning models",
      "landing.features.fertilizer": "Fertilizer Suggestion",
      "landing.features.fertilizerDesc": "Optimize fertilizer usage for better crop health",
      
      // Auth
      "auth.signup": "Sign Up",
      "auth.login": "Login",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.fullName": "Full Name",
      "auth.hasAccount": "Already have an account?",
      "auth.noAccount": "Don't have an account?",
      "auth.signingIn": "Signing in...",
      "auth.signingUp": "Signing up...",
      
      // Modules
      "modules.title": "Select a Module",
      "modules.region": "Select Region",
      "modules.regions.vidarbha": "Vidarbha",
      "modules.regions.western": "Western Maharashtra",
      "modules.regions.marathwada": "Marathwada",
      "modules.regions.konkan": "Konkan",
      "modules.crop": "Crop Recommendation",
      "modules.yield": "Yield Prediction",
      "modules.fertilizer": "Fertilizer Suggestion",
      
      // Input Form
      "input.title": "Enter Parameters",
      "input.nitrogen": "Nitrogen (N)",
      "input.phosphorus": "Phosphorus (P)",
      "input.potassium": "Potassium (K)",
      "input.temperature": "Temperature (°C)",
      "input.ph": "pH Level",
      "input.humidity": "Humidity (%)",
      "input.rainfall": "Rainfall (mm)",
      "input.submit": "Get Prediction",
      "input.submitting": "Analyzing...",
      
      // Results
      "results.title": "Prediction Results",
      "results.confidence": "Confidence",
      "results.explanation": "Explanation",
      "results.printReport": "Print Report",
      "results.backToModules": "Back to Modules",
      
      // Common
      "common.loading": "Loading...",
      "common.error": "Error",
      "common.success": "Success",
    }
  },
  hi: {
    translation: {
      // Navigation
      "nav.home": "होम",
      "nav.modules": "मॉड्यूल",
      "nav.history": "इतिहास",
      "nav.logout": "लॉगआउट",
      "nav.login": "लॉगिन",
      
      // Landing Page
      "landing.title": "एग्रीविस्टा",
      "landing.subtitle": "एआई–एमएल आधारित स्मार्ट फसल योजना और परामर्श प्रणाली",
      "landing.description": "फसल चयन, उपज पूर्वानुमान और उर्वरक प्रबंधन के बारे में सूचित निर्णय लेने के लिए AI की शक्ति का उपयोग करें।",
      "landing.getStarted": "शुरू करें",
      "landing.features.title": "स्मार्ट खेती सुविधाएँ",
      "landing.features.crop": "फसल अनुशंसा",
      "landing.features.cropDesc": "मिट्टी और जलवायु डेटा के आधार पर AI-संचालित फसल सुझाव प्राप्त करें",
      "landing.features.yield": "उपज पूर्वानुमान",
      "landing.features.yieldDesc": "मशीन लर्निंग मॉडल के साथ अपनी फसल की उपज का अनुमान लगाएं",
      "landing.features.fertilizer": "उर्वरक सुझाव",
      "landing.features.fertilizerDesc": "बेहतर फसल स्वास्थ्य के लिए उर्वरक उपयोग को अनुकूलित करें",
      
      // Auth
      "auth.signup": "साइन अप करें",
      "auth.login": "लॉगिन",
      "auth.email": "ईमेल",
      "auth.password": "पासवर्ड",
      "auth.fullName": "पूरा नाम",
      "auth.hasAccount": "पहले से खाता है?",
      "auth.noAccount": "खाता नहीं है?",
      "auth.signingIn": "साइन इन हो रहा है...",
      "auth.signingUp": "साइन अप हो रहा है...",
      
      // Modules
      "modules.title": "एक मॉड्यूल चुनें",
      "modules.region": "क्षेत्र चुनें",
      "modules.regions.vidarbha": "विदर्भ",
      "modules.regions.western": "पश्चिम महाराष्ट्र",
      "modules.regions.marathwada": "मराठवाडा",
      "modules.regions.konkan": "कोंकण",
      "modules.crop": "फसल अनुशंसा",
      "modules.yield": "उपज पूर्वानुमान",
      "modules.fertilizer": "उर्वरक सुझाव",
      
      // Input Form
      "input.title": "पैरामीटर दर्ज करें",
      "input.nitrogen": "नाइट्रोजन (N)",
      "input.phosphorus": "फास्फोरस (P)",
      "input.potassium": "पोटेशियम (K)",
      "input.temperature": "तापमान (°C)",
      "input.ph": "pH स्तर",
      "input.humidity": "आर्द्रता (%)",
      "input.rainfall": "वर्षा (mm)",
      "input.submit": "पूर्वानुमान प्राप्त करें",
      "input.submitting": "विश्लेषण हो रहा है...",
      
      // Results
      "results.title": "पूर्वानुमान परिणाम",
      "results.confidence": "विश्वास",
      "results.explanation": "व्याख्या",
      "results.printReport": "रिपोर्ट प्रिंट करें",
      "results.backToModules": "मॉड्यूल पर वापस जाएं",
      
      // Common
      "common.loading": "लोड हो रहा है...",
      "common.error": "त्रुटि",
      "common.success": "सफलता",
    }
  },
  mr: {
    translation: {
      // Navigation
      "nav.home": "मुख्यपृष्ठ",
      "nav.modules": "मॉड्यूल",
      "nav.history": "इतिहास",
      "nav.logout": "लॉगआउट",
      "nav.login": "लॉगिन",
      
      // Landing Page
      "landing.title": "ॲग्रीव्हिस्टा",
      "landing.subtitle": "एआय–एमएल आधारित स्मार्ट पीक नियोजन आणि सल्ला प्रणाली",
      "landing.description": "पीक निवड, उत्पन्न अंदाज आणि खत व्यवस्थापनाबद्दल माहितीपूर्ण निर्णय घेण्यासाठी AI ची शक्ती वापरा.",
      "landing.getStarted": "सुरू करा",
      "landing.features.title": "स्मार्ट शेती वैशिष्ट्ये",
      "landing.features.crop": "पीक शिफारस",
      "landing.features.cropDesc": "माती आणि हवामान डेटावर आधारित AI-चालित पीक सूचना मिळवा",
      "landing.features.yield": "उत्पन्न अंदाज",
      "landing.features.yieldDesc": "मशीन लर्निंग मॉडेल्ससह तुमच्या पिकाच्या उत्पन्नाचा अंदाज लावा",
      "landing.features.fertilizer": "खत सूचना",
      "landing.features.fertilizerDesc": "चांगल्या पीक आरोग्यासाठी खत वापर अनुकूल करा",
      
      // Auth
      "auth.signup": "साइन अप करा",
      "auth.login": "लॉगिन",
      "auth.email": "ईमेल",
      "auth.password": "पासवर्ड",
      "auth.fullName": "पूर्ण नाव",
      "auth.hasAccount": "आधीच खाते आहे?",
      "auth.noAccount": "खाते नाही?",
      "auth.signingIn": "साइन इन होत आहे...",
      "auth.signingUp": "साइन अप होत आहे...",
      
      // Modules
      "modules.title": "एक मॉड्यूल निवडा",
      "modules.region": "प्रदेश निवडा",
      "modules.regions.vidarbha": "विदर्भ",
      "modules.regions.western": "पश्चिम महाराष्ट्र",
      "modules.regions.marathwada": "मराठवाडा",
      "modules.regions.konkan": "कोकण",
      "modules.crop": "पीक शिफारस",
      "modules.yield": "उत्पन्न अंदाज",
      "modules.fertilizer": "खत सूचना",
      
      // Input Form
      "input.title": "पॅरामीटर्स प्रविष्ट करा",
      "input.nitrogen": "नायट्रोजन (N)",
      "input.phosphorus": "फॉस्फरस (P)",
      "input.potassium": "पोटॅशियम (K)",
      "input.temperature": "तापमान (°C)",
      "input.ph": "pH पातळी",
      "input.humidity": "आर्द्रता (%)",
      "input.rainfall": "पाऊस (mm)",
      "input.submit": "अंदाज मिळवा",
      "input.submitting": "विश्लेषण होत आहे...",
      
      // Results
      "results.title": "अंदाज परिणाम",
      "results.confidence": "आत्मविश्वास",
      "results.explanation": "स्पष्टीकरण",
      "results.printReport": "अहवाल छापा",
      "results.backToModules": "मॉड्यूलवर परत जा",
      
      // Common
      "common.loading": "लोड होत आहे...",
      "common.error": "त्रुटी",
      "common.success": "यश",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
