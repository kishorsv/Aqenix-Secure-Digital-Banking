export type Language = "en" | "es" | "hi";

export interface TranslationSet {
  hero: {
    badge: string;
    headline: string;
    subheading: string;
    ctaGetStarted: string;
    ctaLearnMore: string;
    calculatorTitle: string;
    calculatorAmount: string;
    calculatorTenure: string;
    calculatorEmi: string;
    calculatorAction: string;
  };
  collect: {
    title: string;
    description: string;
    personalTitle: string;
    personalDesc: string;
    personalFields: string[];
    deviceTitle: string;
    deviceDesc: string;
    deviceFields: string[];
    aadhaarTitle: string;
    aadhaarDesc: string;
    aadhaarFields: string[];
    cameraTitle: string;
    cameraDesc: string;
    cameraButton: string;
    micTitle: string;
    micDesc: string;
    micButton: string;
    photoTitle: string;
    photoDesc: string;
    photoButton: string;
    googleTitle: string;
    googleDesc: string;
    googleButton: string;
    notificationTitle: string;
    notificationDesc: string;
    notificationToggle: string;
    commTitle: string;
    commDesc: string;
  };
  declarations: {
    title: string;
    checkAccurate: string;
    checkTerms: string;
    checkPep: string;
    pepInfoTitle: string;
    pepInfoDesc: string;
    pepInfoBulletPoints: string[];
    pepNote: string;
  };
  privacyNotice: {
    title: string;
    notice1: string;
    notice2: string;
    linkPrivacy: string;
    linkTerms: string;
    linkCookies: string;
  };
  footer: {
    linkPrivacy: string;
    linkTerms: string;
    linkSupport: string;
    linkFaq: string;
    ctaGetStarted: string;
    ctaSignIn: string;
    copyright: string;
  };
  onboarding: {
    stepTitle: string[];
    stepLabel: string[];
    btnNext: string;
    btnBack: string;
    btnComplete: string;
    successTitle: string;
    successDesc: string;
    verificationInProgress: string;
    verifiedLabel: string;
    deniedLabel: string;
    allowLabel: string;
    connectedLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  en: {
    hero: {
      badge: "🔒 SSL Secured & Bank-Grade Security",
      headline: "Instant Digital Loans. Secure. Fast. Transparent.",
      subheading: "Apply online in minutes with a secure digital verification process. Complete your profile, verify your identity, and access eligible financial services through a seamless experience.",
      ctaGetStarted: "Get Started",
      ctaLearnMore: "Learn More",
      calculatorTitle: "Eligibility Calculator",
      calculatorAmount: "Loan Amount",
      calculatorTenure: "Tenure",
      calculatorEmi: "Estimated Monthly EMI",
      calculatorAction: "Apply for this Limit",
    },
    collect: {
      title: "Information We Collect",
      description: "To create your account, verify your identity, prevent fraud, comply with financial regulations, and provide lending services, we may request the following information with your consent.",
      personalTitle: "Personal Information",
      personalDesc: "Identity verification, account creation, customer support, and communication.",
      personalFields: ["Full Name", "Mobile Number", "Email Address", "Date of Birth", "Address"],
      deviceTitle: "Device Verification",
      deviceDesc: "Prevent fraud, detect unauthorized access, improve account security, and protect your account.",
      deviceFields: ["Device ID", "SIM Verification", "Device Security Status"],
      aadhaarTitle: "Aadhaar & Identity Verification",
      aadhaarDesc: "Complete digital KYC and comply with applicable financial regulations.",
      aadhaarFields: ["Aadhaar Number", "PAN Card", "Selfie Verification", "Face Verification"],
      cameraTitle: "Camera Permission",
      cameraDesc: "Allow users to scan KYC documents, capture ID cards, take selfies for identity verification, join video KYC sessions, and autofill document information using OCR.",
      cameraButton: "Allow Camera",
      micTitle: "Microphone Permission",
      micDesc: "Enable audio during video identity verification and customer verification sessions where required.",
      micButton: "Allow Microphone",
      photoTitle: "Photo & Media Access",
      photoDesc: "Allow users to upload identity documents, address proof, employment proof, business documents, and education certificates. Only user-selected files will be uploaded.",
      photoButton: "Allow Gallery Access",
      googleTitle: "Google Account Sign-In",
      googleDesc: "Allow secure registration using a Google account. Information that may be used: Name, Email, Profile Picture.",
      googleButton: "Continue with Google",
      notificationTitle: "Notifications",
      notificationDesc: "Receive important updates including loan status, EMI reminders, payment confirmations, security alerts, new offers, rewards, and promotions.",
      notificationToggle: "Allow Notifications",
      commTitle: "Communication Preferences",
      commDesc: "Receive account updates, verification messages, transaction alerts, repayment reminders, and customer support communications through your preferred channels.",
    },
    declarations: {
      title: "Declarations",
      checkAccurate: "I confirm that the information provided is accurate and complete.",
      checkTerms: "I understand that my information will be processed in accordance with the Privacy Policy and Terms of Service.",
      checkPep: "I confirm whether I am a Politically Exposed Person (PEP).",
      pepInfoTitle: "Politically Exposed Person (PEP)",
      pepInfoDesc: "A PEP is an individual who currently holds or has previously held a prominent public position, such as:",
      pepInfoBulletPoints: [
        "Head of State or Government",
        "Government Minister or Cabinet Member",
        "Senior Government / Judicial Official",
        "High-ranking Military Officer",
        "Executive of a State-Owned Enterprise",
        "Senior Political Party Official",
      ],
      pepNote: "Users may be asked to provide additional information where required by law.",
    },
    privacyNotice: {
      title: "Privacy Notice",
      notice1: "We value your privacy. Your information is collected only for identity verification, fraud prevention, account security, regulatory compliance, customer support, and service delivery.",
      notice2: "All data is encrypted during transmission and securely stored using industry-standard security practices.",
      linkPrivacy: "Privacy Policy",
      linkTerms: "Terms & Conditions",
      linkCookies: "Cookie Policy",
    },
    footer: {
      linkPrivacy: "Privacy Policy",
      linkTerms: "Terms of Service",
      linkSupport: "Contact Support",
      linkFaq: "FAQ",
      ctaGetStarted: "Get Started",
      ctaSignIn: "Already have an account? Sign In",
      copyright: "© 2026 Aqenix. All rights reserved. Partnered with RBI-regulated NBFCs.",
    },
    onboarding: {
      stepTitle: [
        "Verify Account",
        "Consent & Permissions",
        "Declarations",
        "Finalize Profile",
      ],
      stepLabel: [
        "Welcome",
        "Permissions",
        "Consent",
        "KYC Profile",
      ],
      btnNext: "Continue",
      btnBack: "Back",
      btnComplete: "Submit & Verify KYC",
      successTitle: "Onboarding Initiated Successfully!",
      successDesc: "Your secure credit review profile has been prepared. Our automated OCR/KYC engine is verifying your credentials in real-time. Please keep your Aadhaar and PAN handy for the upcoming instant video confirmation step.",
      verificationInProgress: "Encrypting & uploading credentials via SSL...",
      verifiedLabel: "Granted",
      deniedLabel: "Denied",
      allowLabel: "Grant",
      connectedLabel: "Linked",
    },
  },
  es: {
    hero: {
      badge: "🔒 Seguridad SSL y de Nivel Bancario",
      headline: "Préstamos Digitales Al Instante. Seguro. Rápido. Transparente.",
      subheading: "Solicite en línea en minutos con un proceso de verificación digital seguro. Complete su perfil, verifique su identidad y acceda a servicios financieros elegibles mediante una experiencia sin fricciones.",
      ctaGetStarted: "Comenzar",
      ctaLearnMore: "Saber más",
      calculatorTitle: "Calculadora de Elegibilidad",
      calculatorAmount: "Monto del Préstamo",
      calculatorTenure: "Plazo",
      calculatorEmi: "EMI Mensual Estimado",
      calculatorAction: "Solicitar este Límite",
    },
    collect: {
      title: "Información que Recopilamos",
      description: "Para crear su cuenta, verificar su identidad, prevenir fraudes, cumplir con las regulaciones financieras y proporcionar servicios de préstamo, podemos solicitar la siguiente información con su consentimiento.",
      personalTitle: "Información Personal",
      personalDesc: "Verificación de identidad, creación de cuentas, soporte al cliente y comunicación.",
      personalFields: ["Nombre Completo", "Número de Teléfono", "Correo Electrónico", "Fecha de Nacimiento", "Dirección"],
      deviceTitle: "Verificación de Dispositivo",
      deviceDesc: "Prevención de fraude, detección de accesos no autorizados, mejora de la seguridad de la cuenta y protección de su cuenta.",
      deviceFields: ["ID de Dispositivo", "Verificación de SIM", "Estado de Seguridad del Dispositivo"],
      aadhaarTitle: "Identificación y Aadhaar",
      aadhaarDesc: "Complete el KYC digital y cumpla con las regulaciones financieras aplicables.",
      aadhaarFields: ["Número de Aadhaar", "Tarjeta PAN", "Verificación con Selfie", "Verificación Facial"],
      cameraTitle: "Permiso de Cámara",
      cameraDesc: "Permita a los usuarios escanear documentos KYC, capturar tarjetas de identificación, tomar selfies para verificar identidad, unirse a sesiones de video KYC y autocompletar información de documentos mediante OCR.",
      cameraButton: "Permitir Cámara",
      micTitle: "Permiso de Micrófono",
      micDesc: "Habilite audio durante la verificación de video y las sesiones de validación del cliente donde sea necesario.",
      micButton: "Permitir Micrófono",
      photoTitle: "Acceso a Fotos y Medios",
      photoDesc: "Permite subir documentos de identidad, comprobantes de domicilio, de empleo, documentos comerciales y certificados educativos. Solo se subirán los archivos seleccionados por el usuario.",
      photoButton: "Permitir Galería",
      googleTitle: "Iniciar Sesión con Google",
      googleDesc: "Permite el registro seguro usando una cuenta de Google. Información que puede usarse: Nombre, Correo, Foto de perfil.",
      googleButton: "Continuar con Google",
      notificationTitle: "Notificaciones",
      notificationDesc: "Reciba actualizaciones importantes, incluyendo estado del préstamo, recordatorios de cuotas, confirmaciones de pago, alertas de seguridad, nuevas ofertas y promociones.",
      notificationToggle: "Permitir Notificaciones",
      commTitle: "Canales de Comunicación",
      commDesc: "Reciba alertas de cuenta, códigos de verificación, alertas de transacciones, recordatorios de pago y soporte a través de sus canales preferidos.",
    },
    declarations: {
      title: "Declaraciones",
      checkAccurate: "Confirmo que la información proporcionada es precisa y completa.",
      checkTerms: "Entiendo que mi información será procesada de acuerdo con la Política de Privacidad y los Términos de Servicio.",
      checkPep: "Confirmo si soy una Persona Expuesta Políticamente (PEP).",
      pepInfoTitle: "Persona Expuesta Políticamente (PEP)",
      pepInfoDesc: "Una PEP es un individuo que ocupa o ha ocupado un cargo público destacado, como:",
      pepInfoBulletPoints: [
        "Jefe de Estado o de Gobierno",
        "Ministro de Gobierno o Miembro del Gabinete",
        "Alto Funcionario Gubernamental o Judicial",
        "Oficial Militar de Alto Rango",
        "Ejecutivo de una Empresa Estatal",
        "Líder de un Partido Político Importante",
      ],
      pepNote: "Es posible que se solicite información adicional según lo requiera la ley.",
    },
    privacyNotice: {
      title: "Aviso de Privacidad",
      notice1: "Valoramos su privacidad. Su información se recopila únicamente para verificación de identidad, prevención de fraudes, seguridad de cuentas, cumplimiento normativo y prestación de servicios.",
      notice2: "Todos los datos se cifran durante la transmisión y se almacenan de forma segura utilizando las mejores prácticas de la industria.",
      linkPrivacy: "Política de Privacidad",
      linkTerms: "Términos y Condiciones",
      linkCookies: "Política de Cookies",
    },
    footer: {
      linkPrivacy: "Política de Privacidad",
      linkTerms: "Términos de Servicio",
      linkSupport: "Soporte de Contacto",
      linkFaq: "Preguntas Frecuentes",
      ctaGetStarted: "Comenzar",
      ctaSignIn: "¿Ya tiene cuenta? Iniciar Sesión",
      copyright: "© 2026 Aqenix. Todos los derechos reservados.",
    },
    onboarding: {
      stepTitle: [
        "Verificar Cuenta",
        "Consentimientos",
        "Declaraciones",
        "Finalizar Perfil",
      ],
      stepLabel: [
        "Bienvenida",
        "Permisos",
        "Consentimiento",
        "Perfil KYC",
      ],
      btnNext: "Continuar",
      btnBack: "Atrás",
      btnComplete: "Enviar y Verificar KYC",
      successTitle: "¡Registro Iniciado con Éxito!",
      successDesc: "Su perfil seguro de evaluación crediticia ha sido preparado. Nuestro motor automatizado de OCR/KYC está validando sus credenciales en tiempo real. Tenga a mano su documento para el siguiente paso.",
      verificationInProgress: "Cifrando y cargando credenciales mediante SSL...",
      verifiedLabel: "Permitido",
      deniedLabel: "Denegado",
      allowLabel: "Permitir",
      connectedLabel: "Vinculado",
    },
  },
  hi: {
    hero: {
      badge: "🔒 SSL सुरक्षित और बैंक-ग्रेड सुरक्षा",
      headline: "तत्काल डिजिटल लोन। सुरक्षित। तेज़। पारदर्शी।",
      subheading: "एक सुरक्षित डिजिटल सत्यापन प्रक्रिया के साथ मिनटों में ऑनलाइन आवेदन करें। अपना प्रोफ़ाइल पूरा करें, अपनी पहचान सत्यापित करें, और एक सहज अनुभव के माध्यम से योग्य वित्तीय सेवाओं तक पहुँचें।",
      ctaGetStarted: "शुरू करें",
      ctaLearnMore: "अधिक जानें",
      calculatorTitle: "पात्रता कैलकुलेटर",
      calculatorAmount: "लोन राशि",
      calculatorTenure: "अवधि",
      calculatorEmi: "अनुमानित मासिक EMI",
      calculatorAction: "इस सीमा के लिए आवेदन करें",
    },
    collect: {
      title: "जानकारी जो हम एकत्र करते हैं",
      description: "आपका खाता बनाने, आपकी पहचान सत्यापित करने, धोखाधड़ी को रोकने, वित्तीय नियमों का पालन करने और उधार सेवाएं प्रदान करने के लिए, हम आपकी सहमति से निम्नलिखित जानकारी का अनुरोध कर सकते हैं।",
      personalTitle: "व्यक्तिगत जानकारी",
      personalDesc: "पहचान सत्यापन, खाता निर्माण, ग्राहक सहायता और संचार।",
      personalFields: ["पूरा नाम", "मोबाइल नंबर", "ईमेल पता", "जन्म तिथि", "पता"],
      deviceTitle: "डिवाइस सत्यापन",
      deviceDesc: "धोखाधड़ी को रोकें, अनधिकृत पहुंच का पता लगाएं, खाता सुरक्षा में सुधार करें और अपने खाते की रक्षा करें।",
      deviceFields: ["डिवाइस आईडी", "सिम सत्यापन", "डिवाइस सुरक्षा स्थिति"],
      aadhaarTitle: "आधार और पहचान सत्यापन",
      aadhaarDesc: "डिजिटल केवाईसी पूरा करें और लागू वित्तीय नियमों का पालन करें।",
      aadhaarFields: ["आधार संख्या", "पैन कार्ड", "सेल्फी सत्यापन", "चेहरा सत्यापन"],
      cameraTitle: "कैमरा अनुमति",
      cameraDesc: "उपयोगकर्ताओं को केवाईसी दस्तावेजों को स्कैन करने, आईडी कार्ड कैप्चर करने, पहचान सत्यापन के लिए सेल्फी लेने, वीडियो केवाईसी सत्रों में शामिल होने और ओसीआर का उपयोग करके दस्तावेज़ जानकारी को स्वतः भरने की अनुमति दें।",
      cameraButton: "कैमरा अनुमति दें",
      micTitle: "माइक्रोफ़ोन अनुमति",
      micDesc: "आवश्यकता पड़ने पर वीडियो पहचान सत्यापन और ग्राहक सत्यापन सत्रों के दौरान ऑडियो सक्षम करें।",
      micButton: "माइक्रोफ़ोन अनुमति दें",
      photoTitle: "फ़ोटो और मीडिया एक्सेस",
      photoDesc: "उपयोगकर्ताओं को पहचान दस्तावेज, पते का प्रमाण, रोजगार का प्रमाण, व्यावसायिक दस्तावेज और शिक्षा प्रमाण पत्र अपलोड करने की अनुमति दें। केवल उपयोगकर्ता द्वारा चुनी गई फाइलें ही अपलोड की जाएंगी।",
      photoButton: "गैलरी एक्सेस दें",
      googleTitle: "गूगल अकाउंट साइन-इन",
      googleDesc: "गूगल खाते का उपयोग करके सुरक्षित पंजीकरण की अनुमति दें। उपयोग की जाने वाली जानकारी: नाम, ईमेल, प्रोफ़ाइल चित्र।",
      googleButton: "गूगल के साथ जारी रखें",
      notificationTitle: "अधिसूचनाएं (Notifications)",
      notificationDesc: "लोन की स्थिति, ईएमआई रिमाइंडर, भुगतान पुष्टि, सुरक्षा अलर्ट, नए ऑफ़र और पुरस्कारों सहित महत्वपूर्ण अपडेट प्राप्त करें।",
      notificationToggle: "सूचनाओं की अनुमति दें",
      commTitle: "संचार प्राथमिकताएं",
      commDesc: "अपने पसंदीदा चैनलों के माध्यम से खाता अपडेट, सत्यापन संदेश, लेनदेन अलर्ट, पुनर्भुगतान अनुस्मारक और ग्राहक सहायता संचार प्राप्त करें।",
    },
    declarations: {
      title: "घोषणाएं (Declarations)",
      checkAccurate: "मैं पुष्टि करता हूं कि प्रदान की गई जानकारी सटीक और पूर्ण है।",
      checkTerms: "मैं समझता हूं कि मेरी जानकारी को गोपनीयता नीति और सेवा की शर्तों के अनुसार संसाधित किया जाएगा।",
      checkPep: "मैं पुष्टि करता हूं कि क्या मैं एक राजनीतिक रूप से उजागर व्यक्ति (PEP) हूं।",
      pepInfoTitle: "राजनीतिक रूप से उजागर व्यक्ति (PEP)",
      pepInfoDesc: "एक पीईपी वह व्यक्ति है जो वर्तमान में या पहले से कोई प्रमुख सार्वजनिक पद संभालता है, जैसे:",
      pepInfoBulletPoints: [
        "देश या सरकार के प्रमुख",
        "सरकारी मंत्री या कैबिनेट सदस्य",
        "वरिष्ठ सरकारी / न्यायिक अधिकारी",
        "उच्च पदस्थ सैन्य अधिकारी",
        "राज्य के स्वामित्व वाले उद्यम के कार्यकारी",
        "वरिष्ठ राजनीतिक दल के अधिकारी",
      ],
      pepNote: "कानून द्वारा आवश्यक होने पर उपयोगकर्ताओं से अतिरिक्त जानकारी प्रदान करने के लिए कहा जा सकता है।",
    },
    privacyNotice: {
      title: "गोपनीयता सूचना",
      notice1: "हम आपकी गोपनीयता का सम्मान करते हैं। आपकी जानकारी केवल पहचान सत्यापन, धोखाधड़ी की रोकथाम, खाता सुरक्षा, नियामक अनुपालन, ग्राहक सहायता और सेवा वितरण के लिए एकत्र की जाती है।",
      notice2: "सभी डेटा ट्रांसमिशन के दौरान एन्क्रिप्टेड होते हैं और उद्योग-मानक सुरक्षा प्रथाओं का उपयोग करके सुरक्षित रूप से संग्रहीत किए जाते हैं।",
      linkPrivacy: "गोपनीयता नीति",
      linkTerms: "नियम और शर्तें",
      linkCookies: "कुकी नीति",
    },
    footer: {
      linkPrivacy: "गोपनीयता नीति",
      linkTerms: "सेवा की शर्तें",
      linkSupport: "संपर्क समर्थन",
      linkFaq: "अक्सर पूछे जाने वाले प्रश्न",
      ctaGetStarted: "शुरू करें",
      ctaSignIn: "पहले से ही खाता है? साइन इन करें",
      copyright: "© 2026 Aqenix. सर्वाधिकार सुरक्षित। RBI-पंजीकृत NBFC के साथ भागीदारी।",
    },
    onboarding: {
      stepTitle: [
        "खाता सत्यापित करें",
        "सहमति और अनुमतियां",
        "घोषणाएं",
        "प्रोफ़ाइल पूर्ण करें",
      ],
      stepLabel: [
        "स्वागत",
        "अनुमतियां",
        "सहमति",
        "केवाईसी प्रोफ़ाइल",
      ],
      btnNext: "जारी रखें",
      btnBack: "पीछे जाएं",
      btnComplete: "केवाईसी जमा और सत्यापित करें",
      successTitle: "ऑनबोर्डिंग सफलतापूर्वक शुरू हुई!",
      successDesc: "आपकी सुरक्षित क्रेडिट समीक्षा प्रोफ़ाइल तैयार की गई है। हमारा स्वचालित ओसीआर/केवाईसी इंजन वास्तविक समय में आपके क्रेडेंशियल्स की पुष्टि कर रहा है। कृपया आगामी त्वरित वीडियो पुष्टि चरण के लिए अपना आधार और पैन संभाल कर रखें।",
      verificationInProgress: "एसएसएल के माध्यम से क्रेडेंशियल्स को एन्क्रिप्ट और अपलोड किया जा रहा है...",
      verifiedLabel: "स्वीकृत",
      deniedLabel: "अस्वीकृत",
      allowLabel: "अनुमति दें",
      connectedLabel: "जुड़ा हुआ",
    },
  }
};
