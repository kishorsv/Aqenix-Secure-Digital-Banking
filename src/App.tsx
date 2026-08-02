import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Check,
  AlertCircle,
  Camera,
  Mic,
  Image as ImageIcon,
  Bell,
  Mail,
  FileText,
  CheckCircle2,
  HelpCircle,
  Send,
  X,
  ChevronRight,
  ChevronDown,
  User,
  Lock,
  Globe,
  Sun,
  Moon,
  RefreshCw,
  Sparkles,
  Calculator,
  AlertTriangle,
  Info,
  Phone,
  MessageSquare,
  FileSpreadsheet,
  Download,
  Fingerprint,
  Calendar,
  Award,
  TrendingUp,
  Coins,
  FileCheck,
  ScanText,
  Wand2,
  FileSearch,
  Eye,
  ZoomIn,
  ZoomOut,
  Trash2,
  CheckSquare,
  Square,
  Tag,
  Plus,
  Lightbulb
} from "lucide-react";
import { TRANSLATIONS, Language, TranslationSet } from "./types";
import LoanRepaymentCharts from "./components/LoanRepaymentCharts";

const getDefaultTags = (fileName: string) => {
  const lower = fileName.toLowerCase();
  if (lower.includes("aadhaar") || lower.includes("pan") || lower.includes("kyc") || lower.includes("id")) {
    return ["Identity", "Personal"];
  }
  if (lower.includes("tax") || lower.includes("itr") || lower.includes("w2") || lower.includes("form16")) {
    return ["Tax", "Financial"];
  }
  if (lower.includes("salary") || lower.includes("pay") || lower.includes("work") || lower.includes("employment")) {
    return ["Work", "Income"];
  }
  return ["Personal"];
};

const getTagBadgeStyle = (tag: string) => {
  const lower = tag.toLowerCase();
  if (lower === "work") return "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-800/60";
  if (lower === "personal") return "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800/60";
  if (lower === "tax") return "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60";
  if (lower === "identity" || lower === "kyc") return "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/60";
  if (lower === "income" || lower === "financial") return "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800/60";
  return "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700";
};
import { auth, googleProvider, db } from "./lib/firebase";
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import LoanComparison from "./components/LoanComparison";
import AdvancedEMICalculator from "./components/AdvancedEMICalculator";
import AnimatedCounter from "./components/AnimatedCounter";
import PasskeyAuthManager from "./components/PasskeyAuthManager";
import Navbar from "./components/Navbar";
import HeroCanvas from "./components/HeroCanvas";
import AIFeatures from "./components/AIFeatures";
import LiveDashboard from "./components/LiveDashboard";
import StatsSection from "./components/StatsSection";
import TestimonialCarousel from "./components/TestimonialCarousel";
import SecuritySection from "./components/SecuritySection";
import PricingSection from "./components/PricingSection";
import AIChatDrawer from "./components/AIChatDrawer";
import Footer from "./components/Footer";
import FinancialHealthCenter from "./components/FinancialHealthCenter";
import SmartLoanRecommendation from "./components/SmartLoanRecommendation";
import CustomerSupportCenter from "./components/CustomerSupportCenter";
import FeedbackHub from "./components/FeedbackHub";
import AIFeedbackAnalyzer from "./components/AIFeedbackAnalyzer";
import FinancialLearningCenter from "./components/FinancialLearningCenter";
import RewardsHub from "./components/RewardsHub";
import NotificationCenter from "./components/NotificationCenter";
import FraudDetectionMonitor from "./components/FraudDetectionMonitor";
import AdminDashboard from "./components/AdminDashboard";
import PersonalFinanceManager from "./components/PersonalFinanceManager";
import AIEmiSavingsInsightsBanner from "./components/AIEmiSavingsInsightsBanner";
import SelfieProTipsOverlay from "./components/SelfieProTipsOverlay";
import SmartAutomationHub from "./components/SmartAutomationHub";
import DigitalReceiptVault from "./components/DigitalReceiptVault";
import SecurityAndPersonalizationHub from "./components/SecurityAndPersonalizationHub";
import FutureModulesSuite from "./components/FutureModulesSuite";
import AILifeAssistantSuite from "./components/AILifeAssistantSuite";
import NexoraLogoShowcase from "./components/NexoraLogoShowcase";

const DotLottiePlayer = "dotlottie-player" as any;

const getDocCopyMetadata = (docName?: string, docType?: string) => {
  const lowerName = (docName || "").toLowerCase();
  const lowerType = (docType || "").toLowerCase();

  const isDigital =
    lowerName.includes("pdf") ||
    lowerName.includes("digi") ||
    lowerName.includes("eaadhaar") ||
    lowerName.includes("e-aadhaar") ||
    lowerName.includes("digital") ||
    lowerName.includes("xml") ||
    lowerType.includes("pdf");

  if (isDigital) {
    return {
      type: "Verified Digital Copy" as const,
      badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
      dotClass: "bg-emerald-500 animate-pulse",
      bgSubtle: "bg-emerald-500/10 dark:bg-emerald-950/40",
      borderSubtle: "border-emerald-500/30",
      textColor: "text-emerald-600 dark:text-emerald-400"
    };
  }
  return {
    type: "Scanned Physical Copy" as const,
    badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    dotClass: "bg-amber-500 animate-pulse",
    bgSubtle: "bg-amber-500/10 dark:bg-amber-950/40",
    borderSubtle: "border-amber-500/30",
    textColor: "text-amber-600 dark:text-amber-400"
  };
};

interface LottieAnimationProps {
  type?: "kyc" | "approval" | "vault";
  className?: string;
}

function LottieAnimation({ type = "kyc", className = "w-8 h-8" }: LottieAnimationProps) {
  if (type === "kyc") {
    return (
      <div className={`relative flex-shrink-0 flex items-center justify-center ${className}`}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-xl border border-dashed border-emerald-500/60"
        />
        <motion.div
          animate={{ scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center relative shadow-xs"
        >
          <ShieldCheck className="w-4 h-4" />
        </motion.div>
      </div>
    );
  }

  if (type === "approval") {
    return (
      <div className={`relative flex-shrink-0 flex items-center justify-center ${className}`}>
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0.1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-xl bg-blue-500/30"
        />
        <motion.div
          animate={{ y: [-1, 1, -1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center relative shadow-xs"
        >
          <Sparkles className="w-4 h-4" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`relative flex-shrink-0 flex items-center justify-center ${className}`}>
      <motion.div
        animate={{ scale: [0.98, 1.04, 0.98] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center relative shadow-xs"
      >
        <Lock className="w-4 h-4" />
      </motion.div>
    </div>
  );
}

export default function App() {
  // Localization state
  const [lang, setLang] = useState<Language>("en");
  const t: TranslationSet = TRANSLATIONS[lang];

  // Dark mode state (Default dark for Luxury FinTech theme)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Active top-level navigation tab: 'hero' | 'features' | 'loans' | 'dashboard' | 'pricing' | 'security' | 'ai-copilot'
  const [activeTab, setActiveTab] = useState<string>("hero");

  // Active step state: 0 (Welcome & Calculator), 1 (Permissions & Accounts), 2 (Declarations & PEP), 3 (KYC Profile & Verification), 4 (Success / Approval)
  const [activeStep, setActiveStep] = useState<number>(0);
  const [highestStep, setHighestStep] = useState<number>(0);

  // Expandable sections in Step 1 (Information we collect)
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    personal: true,
    device: false,
    identity: false,
  });

  // Interactive Calculator state
  const [loanAmount, setLoanAmount] = useState<number>(150000); // in local currency
  const [loanTenure, setLoanTenure] = useState<number>(12); // months
  const [interestRate, setInterestRate] = useState<number>(11.5); // % APR
  const [calculatedEMI, setCalculatedEMI] = useState<number>(0);
  const [totalRepay, setTotalRepay] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);

  // Interactive System Permissions States
  const [permissionStates, setPermissionStates] = useState({
    camera: "idle", // 'idle', 'requesting', 'granted', 'denied'
    microphone: "idle", // 'idle', 'requesting', 'granted', 'denied'
    gallery: "idle", // 'idle', 'granted'
    notifications: false,
  });
  
  // Simulated Camera stream state
  const [cameraStreamActive, setCameraStreamActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Google Firebase Auth user state
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);

  // Google Account link state
  const [googleAccount, setGoogleAccount] = useState<{
    connected: boolean;
    name: string;
    email: string;
    photo: string;
  } | null>(null);

  // Notification toggle details helper
  const [showNotificationAlert, setShowNotificationAlert] = useState(false);

  // Communication Preferences State
  const [commPreferences, setCommPreferences] = useState({
    whatsapp: true,
    sms: true,
    email: false,
  });

  // Declarations states
  const [declarations, setDeclarations] = useState({
    accurate: false,
    terms: false,
    isPep: false, // Politically Exposed Person check
  });
  const [showPepDetails, setShowPepDetails] = useState(false);

  // Step 4 Profile fields & validation
  const [profileForm, setProfileForm] = useState({
    fullName: "",
    mobileNumber: "",
    emailAddress: "",
    dob: "",
    address: "",
    aadhaarNumber: "",
    panCard: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Simulated live KYC scanner & selfie state
  const [selfieCaptured, setSelfieCaptured] = useState<string | null>(null);
  const [isScanningSelfie, setIsScanningSelfie] = useState(false);
  const [showSelfieProTips, setShowSelfieProTips] = useState(false);
  const [ocrVerified, setOcrVerified] = useState(false);
  const [faceMatchScore, setFaceMatchScore] = useState<number | null>(null);

  // Final verification modal & loader
  const [isVerifyingFinal, setIsVerifyingFinal] = useState(false);
  const [verificationProgressStep, setVerificationProgressStep] = useState(0);
  const [verificationLogs, setVerificationLogs] = useState<string[]>([]);

  // Selected files list & Document Preview Modal State
  const [selectedDocs, setSelectedDocs] = useState<{ name: string; size: string; type: string; tags?: string[]; expiryDate?: string; previewUrl?: string; file?: File }[]>([]);
  const [checkedDocIndices, setCheckedDocIndices] = useState<number[]>([]);
  const [previewModalDoc, setPreviewModalDoc] = useState<{ name: string; size: string; type: string; tags?: string[]; expiryDate?: string; previewUrl?: string; file?: File } | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [activeTagPickerIndex, setActiveTagPickerIndex] = useState<number | null>(null);
  const [customTagInput, setCustomTagInput] = useState<string>("");

  const isDocExpired = (expiryDate?: string) => {
    if (!expiryDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(expiryDate);
    exp.setHours(0, 0, 0, 0);
    return exp < today;
  };

  const handleUpdateDocExpiryDate = (docIndex: number, newDate: string) => {
    setSelectedDocs((prev) =>
      prev.map((d, i) => (i === docIndex ? { ...d, expiryDate: newDate } : d))
    );
    if (previewModalDoc) {
      setPreviewModalDoc((prev) => (prev ? { ...prev, expiryDate: newDate } : null));
    }
  };

  const handleAddTagToDoc = (docIndex: number, tag: string) => {
    const cleanTag = tag.trim();
    if (!cleanTag) return;
    setSelectedDocs((prev) =>
      prev.map((d, i) => {
        if (i !== docIndex) return d;
        const currentTags = d.tags || [];
        if (currentTags.includes(cleanTag)) return d;
        return { ...d, tags: [...currentTags, cleanTag] };
      })
    );
    if (previewModalDoc) {
      const currentTags = previewModalDoc.tags || [];
      if (!currentTags.includes(cleanTag)) {
        setPreviewModalDoc({ ...previewModalDoc, tags: [...currentTags, cleanTag] });
      }
    }
    setCustomTagInput("");
  };

  const handleRemoveTagFromDoc = (docIndex: number, tagToRemove: string) => {
    setSelectedDocs((prev) =>
      prev.map((d, i) => {
        if (i !== docIndex) return d;
        const currentTags = d.tags || [];
        return { ...d, tags: currentTags.filter((t) => t !== tagToRemove) };
      })
    );
    if (previewModalDoc) {
      const currentTags = previewModalDoc.tags || [];
      setPreviewModalDoc({ ...previewModalDoc, tags: currentTags.filter((t) => t !== tagToRemove) });
    }
  };

  // Automated OCR Simulation State
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrStatusText, setOcrStatusText] = useState("");
  const [ocrExtractedData, setOcrExtractedData] = useState<{
    fullName: string;
    aadhaarNumber: string;
    panCard: string;
    dob: string;
    address: string;
    mobileNumber: string;
    emailAddress: string;
    docName: string;
    copyType: string;
  } | null>(null);
  const [autoFilledFields, setAutoFilledFields] = useState<string[]>([]);

  // AI Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: "user" | "model"; content: string }[]>([
    {
      role: "model",
      content: "Hello! I am your Aqenix AI Security Assistant. I can help answer questions regarding our state-of-the-art encryption, KYC document scanning, video identification process, Politically Exposed Persons (PEP) declarations, or dynamic calculations. How can I assist you today?"
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        setGoogleAccount({
          connected: true,
          name: user.displayName || "User",
          email: user.email || "",
          photo: user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        });

        // Prepopulate basic details if profileForm is empty
        setProfileForm((prev) => ({
          ...prev,
          fullName: prev.fullName || user.displayName || "",
          emailAddress: prev.emailAddress || user.email || "",
        }));

        // Load saved state from Firestore
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setProfileForm((prev) => ({
              ...prev,
              fullName: data.fullName || prev.fullName || user.displayName || "",
              emailAddress: data.emailAddress || prev.emailAddress || user.email || "",
              mobileNumber: data.mobileNumber || "",
              dob: data.dob || "",
              address: data.address || "",
              aadhaarNumber: data.aadhaarNumber || "",
              panCard: data.panCard || "",
            }));
            if (typeof data.activeStep === "number") {
              setActiveStep(data.activeStep);
            }
            if (typeof data.highestStep === "number") {
              setHighestStep(data.highestStep);
            }
            if (data.loanAmount) setLoanAmount(data.loanAmount);
            if (data.loanTenure) setLoanTenure(data.loanTenure);
            if (data.declarations) setDeclarations(data.declarations);
            if (data.permissions) setPermissionStates(data.permissions);
            if (data.selfieCaptured) setSelfieCaptured(data.selfieCaptured);
          }
        } catch (error) {
          console.error("Error loading user profile from Firestore:", error);
        }
      } else {
        setGoogleAccount(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Debounced auto-save of application details to Firestore
  useEffect(() => {
    if (!currentUser) return;

    const timer = setTimeout(async () => {
      try {
        const docRef = doc(db, "users", currentUser.uid);
        await setDoc(docRef, {
          fullName: profileForm.fullName,
          emailAddress: profileForm.emailAddress,
          mobileNumber: profileForm.mobileNumber,
          dob: profileForm.dob,
          address: profileForm.address,
          aadhaarNumber: profileForm.aadhaarNumber,
          panCard: profileForm.panCard,
          activeStep,
          highestStep,
          loanAmount,
          loanTenure,
          interestRate,
          calculatedEMI,
          totalRepay,
          totalInterest,
          declarations,
          permissions: permissionStates,
          selfieCaptured,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } catch (error) {
        console.error("Error auto-saving progress to Firestore:", error);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [
    currentUser,
    profileForm.fullName,
    profileForm.emailAddress,
    profileForm.mobileNumber,
    profileForm.dob,
    profileForm.address,
    profileForm.aadhaarNumber,
    profileForm.panCard,
    activeStep,
    highestStep,
    loanAmount,
    loanTenure,
    declarations.accurate,
    declarations.terms,
    declarations.isPep,
    permissionStates.camera,
    permissionStates.microphone,
    permissionStates.gallery,
    permissionStates.notifications,
    selfieCaptured
  ]);

  // Handle Google Sign-in with Firebase Auth
  const handleGoogleSignIn = async () => {
    if (auth.currentUser) {
      try {
        await signOut(auth);
        setGoogleAccount(null);
        setProfileForm({
          fullName: "",
          mobileNumber: "",
          emailAddress: "",
          dob: "",
          address: "",
          aadhaarNumber: "",
          panCard: "",
        });
      } catch (error) {
        console.error("Error signing out:", error);
      }
    } else {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        setGoogleAccount({
          connected: true,
          name: user.displayName || "User",
          email: user.email || "",
          photo: user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        });
        setProfileForm((prev) => ({
          ...prev,
          fullName: user.displayName || prev.fullName || "",
          emailAddress: user.email || prev.emailAddress || "",
        }));

        // Write basic user profile to Firestore
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (!docSnap.exists()) {
          await setDoc(docRef, {
            emailAddress: user.email || "",
            fullName: user.displayName || "",
            createdAt: new Date().toISOString(),
          });
        }
      } catch (error) {
        console.error("Error signing in with Google:", error);
      }
    }
  };

  // Recalculate EMI whenever amount, tenure, or interest changes
  useEffect(() => {
    // Interest formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
    const monthlyRate = interestRate / 12 / 100;
    const n = loanTenure;
    if (monthlyRate === 0) {
      setCalculatedEMI(loanAmount / n);
      setTotalRepay(loanAmount);
      setTotalInterest(0);
    } else {
      const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
      const total = emi * n;
      setCalculatedEMI(Math.round(emi));
      setTotalRepay(Math.round(total));
      setTotalInterest(Math.round(total - loanAmount));
    }
  }, [loanAmount, loanTenure, interestRate]);

  // Handle request camera
  const requestCameraPermission = async () => {
    setPermissionStates((prev) => ({ ...prev, camera: "requesting" }));
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setPermissionStates((prev) => ({ ...prev, camera: "granted" }));
        setCameraStreamActive(true);
        setTimeout(() => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch((err) => console.log("Video play error:", err));
          }
        }, 300);
      } else {
        // Fallback simulation
        setTimeout(() => {
          setPermissionStates((prev) => ({ ...prev, camera: "granted" }));
          setCameraStreamActive(true);
        }, 800);
      }
    } catch (err) {
      console.warn("Real camera access was denied or unsupported. Simulating success fallback.", err);
      setTimeout(() => {
        setPermissionStates((prev) => ({ ...prev, camera: "granted" }));
        setCameraStreamActive(true);
      }, 800);
    }
  };

  // Stop camera stream
  const stopCameraStream = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraStreamActive(false);
  };

  // Handle request microphone
  const requestMicrophonePermission = async () => {
    setPermissionStates((prev) => ({ ...prev, microphone: "requesting" }));
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setPermissionStates((prev) => ({ ...prev, microphone: "granted" }));
      } else {
        setTimeout(() => {
          setPermissionStates((prev) => ({ ...prev, microphone: "granted" }));
        }, 600);
      }
    } catch (err) {
      console.warn("Real microphone access was denied/unsupported. Simulating success fallback.", err);
      setTimeout(() => {
        setPermissionStates((prev) => ({ ...prev, microphone: "granted" }));
      }, 600);
    }
  };

  // Automated OCR Simulation function for uploaded identity documents
  const runOcrSimulation = (filesToScan?: { name: string; type: string }[]) => {
    const docs = filesToScan && filesToScan.length > 0 ? filesToScan : selectedDocs;
    const targetDoc = docs.length > 0 ? docs[docs.length - 1] : { name: "Identity_Proof_Aadhaar.pdf", type: "pdf" };

    setIsOcrProcessing(true);
    setOcrProgress(15);
    setOcrStatusText(`Reading ${targetDoc.name}...`);

    setTimeout(() => {
      setOcrProgress(45);
      setOcrStatusText(`Applying AI Vision OCR filters on ${targetDoc.name}...`);
    }, 500);

    setTimeout(() => {
      setOcrProgress(75);
      setOcrStatusText(`Extracting Name, Aadhaar/PAN IDs, DOB & Address...`);
    }, 1100);

    setTimeout(() => {
      setOcrProgress(100);
      setOcrStatusText("OCR extraction complete! Pre-filling Step 3 profile form.");

      // Intelligent fallback logic using user credentials if available
      const extractedName = currentUser?.displayName || googleAccount?.name || "Kishu Kishor";
      const extractedEmail = currentUser?.email || googleAccount?.email || "kishukishorsv123@gmail.com";
      const extractedAadhaar = "6839 2041 8293";
      const extractedPan = "BKVPK8291F";
      const extractedDob = "1994-08-25";
      const extractedAddress = "42, High-Street Financial District, Block C-3, New Delhi - 110001";
      const extractedMobile = "9876543210";

      const copyMeta = getDocCopyMetadata(targetDoc.name, targetDoc.type);

      const extracted = {
        fullName: extractedName,
        aadhaarNumber: extractedAadhaar,
        panCard: extractedPan,
        dob: extractedDob,
        address: extractedAddress,
        mobileNumber: extractedMobile,
        emailAddress: extractedEmail,
        docName: targetDoc.name,
        copyType: copyMeta.type,
      };

      setOcrExtractedData(extracted);
      setProfileForm({
        fullName: extractedName,
        mobileNumber: extractedMobile,
        emailAddress: extractedEmail,
        dob: extractedDob,
        address: extractedAddress,
        aadhaarNumber: extractedAadhaar,
        panCard: extractedPan,
      });
      setAutoFilledFields(["fullName", "aadhaarNumber", "panCard", "dob", "address", "mobileNumber", "emailAddress"]);
      setFormErrors({});

      setTimeout(() => {
        setIsOcrProcessing(false);
      }, 400);
    }, 1600);
  };

  // Handle virtual file upload
  const triggerFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files).map((f: File) => ({
        name: f.name,
        size: (f.size / 1024 / 1024).toFixed(2) + " MB",
        type: f.type || "application/octet-stream",
        tags: getDefaultTags(f.name),
        previewUrl: f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined,
        file: f,
      }));
      setSelectedDocs((prev) => {
        const next = [...prev, ...filesArray];
        runOcrSimulation(next);
        return next;
      });
      setPermissionStates((prev) => ({ ...prev, gallery: "granted" }));
    }
  };

  // Quick prepopulate helper for onboarding verification demo
  const quickPrepopulate = () => {
    setProfileForm({
      fullName: "Kishu Kishor",
      mobileNumber: "9876543210",
      emailAddress: "kishukishorsv123@gmail.com",
      dob: "1994-08-25",
      address: "42, High-Street Financial District, Block C-3, New Delhi, India",
      aadhaarNumber: "1234 5678 9012",
      panCard: "ABCDE1234F",
    });
    setFormErrors({});
  };

  // Scan live selfie visualizer simulation
  const startSelfieScan = () => {
    setIsScanningSelfie(true);
    setFaceMatchScore(null);
    setOcrVerified(false);
    setShowSelfieProTips(true); // Automatically show Pro-tips overlay when scan begins
    
    // Simulate interactive facial scanning analysis
    setTimeout(() => {
      setSelfieCaptured("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80");
      setIsScanningSelfie(false);
      setOcrVerified(true);
      setFaceMatchScore(Math.floor(Math.random() * 8) + 92); // Random score between 92% and 99%
    }, 2800);
  };

  // Chat message submit
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatMessage("");
    setChatHistory((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsChatLoading(true);

    // Auto scroll to bottom
    setTimeout(() => {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);

    try {
      const historyPayload = chatHistory.map((h) => ({
        role: h.role === "user" ? "user" : "model",
        content: h.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, history: historyPayload }),
      });

      const data = await res.json();
      setChatHistory((prev) => [...prev, { role: "model", content: data.text || "I am here to guide you with security." }]);
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        {
          role: "model",
          content: "Sorry, I am having trouble connecting to the security server right now. Rest assured all transmissions remain highly secure and private. Is there any particular onboarding step you'd like guidance with?"
        }
      ]);
    } finally {
      setIsChatLoading(false);
      setTimeout(() => {
        chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  // Onboarding Step navigation with safety checks
  const handleNextStep = () => {
    if (activeStep === 0) {
      setActiveStep(1);
    } else if (activeStep === 1) {
      setActiveStep(2);
    } else if (activeStep === 2) {
      // Validate that mandatory declarations are accepted
      if (!declarations.accurate || !declarations.terms) {
        alert(lang === "en" 
          ? "Please accept both mandatory checkboxes (Accuracy and Privacy Terms) to continue." 
          : lang === "es" 
          ? "Por favor acepte ambas casillas obligatorias para continuar." 
          : "कृपया जारी रखने के लिए दोनों अनिवार्य बक्से (सटीकता और गोपनीयता नियम) स्वीकार करें।");
        return;
      }
      setActiveStep(3);
    } else if (activeStep === 3) {
      // Validate profile form fields
      const errors: Record<string, string> = {};
      if (!profileForm.fullName.trim()) errors.fullName = "Full Name is required";
      if (!profileForm.mobileNumber.trim()) errors.mobileNumber = "Valid Mobile Number is required";
      if (!profileForm.emailAddress.trim()) errors.emailAddress = "Email is required";
      if (!profileForm.dob) errors.dob = "Date of Birth is required";
      if (!profileForm.address.trim()) errors.address = "Current Address is required";
      if (!profileForm.aadhaarNumber.trim()) errors.aadhaarNumber = "Aadhaar number is required for digital KYC";
      if (!profileForm.panCard.trim()) errors.panCard = "PAN Card is required";
      
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        // Alert user
        alert(lang === "en" 
          ? "Please fill in all required profile fields to process digital identity check." 
          : "कृपया डिजिटल सत्यापन के लिए सभी आवश्यक फ़ील्ड भरें।");
        return;
      }

      // Trigger high-fidelity digital KYC verification pipeline
      startFinalVerification();
    }
  };

  const handlePrevStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  // High-fidelity digital verification simulation
  const startFinalVerification = () => {
    setIsVerifyingFinal(true);
    setVerificationProgressStep(0);
    setVerificationLogs([]);

    const logMessages = [
      "Establishing AES-256 SSL handshake with Central UIDAI Registry...",
      "Extracting e-Aadhaar secure package and validating digital signature...",
      "OCR validation on PAN Card ID (Status: ACTIVE, Category: INDIVIDUAL)...",
      "Analyzing face geometry selfie photo vs. registered official ID photo...",
      "Analyzing SIM Verification telemetry logs for active device fraud protection...",
      "Validating PEP compliance declaration registry list...",
      "Generating secure instant credit scoring from bureau parameters...",
      "Generating digital onboarding certificate of consent & sealing vault..."
    ];

    let currentLogIndex = 0;
    
    const interval = setInterval(() => {
      if (currentLogIndex < logMessages.length) {
        setVerificationLogs((prev) => [...prev, logMessages[currentLogIndex]]);
        setVerificationProgressStep((prev) => Math.min(prev + 12.5, 100));
        currentLogIndex++;
      } else {
        clearInterval(interval);
        // Complete verification and route to step 4 (Success Screen)
        setTimeout(() => {
          setIsVerifyingFinal(false);
          setActiveStep(4);
        }, 1200);
      }
    }, 900);
  };

  // Tracking highest reached step to allow step clicking navigation
  useEffect(() => {
    if (activeStep > highestStep) {
      setHighestStep(activeStep);
    }
  }, [activeStep, highestStep]);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? "bg-[#0A0A0A] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Sticky Luxury Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        userEmail={profileForm.emailAddress}
        userName={profileForm.fullName}
        lang={lang}
        setLang={setLang}
        onOpenAuthModal={handleGoogleSignIn}
        onApplyNowClick={() => {
          setActiveTab("loans");
          setActiveStep(1);
        }}
      />

      {/* Floating Corner AI Copilot Drawer */}
      <AIChatDrawer
        lang={lang}
        onApplyNow={() => {
          setActiveTab("loans");
          setActiveStep(1);
        }}
      />

      {/* TAB 1: HERO & COMPLETE HOME LANDING EXPERIENCE */}
      {activeTab === "hero" && (
        <div className="relative pt-20">
          
          {/* Full-Screen Hero Section with Cinematic Canvas Background */}
          <section className="relative min-h-[90vh] flex items-center justify-center pt-16 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            
            {/* Interactive Neural Canvas */}
            <HeroCanvas interactive={true} />

            <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/10 backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                <span>Next Generation AI Financial Platform</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
                Next Generation <br />
                <span className="text-gradient-gold">AI Financial Platform</span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-medium">
                Fast. Secure. Intelligent. Experience the future of digital finance powered by Artificial Intelligence.
              </p>

              {/* Cyber Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => {
                    setActiveTab("loans");
                    setActiveStep(1);
                  }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 font-black rounded-2xl text-sm transition-all duration-300 shadow-2xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Get Started</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    setActiveTab("loans");
                    setActiveStep(1);
                  }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white font-black rounded-2xl text-sm transition-all duration-300 shadow-2xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer border border-blue-400/30"
                >
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span>Apply Now</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setActiveTab("features")}
                  className="px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 text-slate-200 border border-white/10 rounded-2xl text-sm font-bold transition-all hover:scale-105 cursor-pointer backdrop-blur-md"
                >
                  Explore Features
                </button>
              </div>

              {/* Embedded Live Loan Calculator Preview */}
              <div className="pt-10 max-w-2xl mx-auto text-left">
                <div className="bg-[#18181B]/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
                  <div className="flex justify-between items-center pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <Calculator className="w-5 h-5 text-amber-400" />
                      <h3 className="text-base font-bold text-white">{t.hero.calculatorTitle}</h3>
                    </div>
                    <span className="text-xs bg-amber-400/10 border border-amber-400/30 text-amber-400 px-3 py-1 rounded-full font-extrabold uppercase">
                      11.5% fixed APR
                    </span>
                  </div>

                  {/* Amount Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-400">{t.hero.calculatorAmount}</span>
                      <span className="text-amber-400 text-sm">
                        {lang === "hi" ? `₹${loanAmount.toLocaleString()}` : `$${loanAmount.toLocaleString()}`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="1000000"
                      step="5000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full accent-amber-400 h-2 bg-zinc-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Tenure Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-400">{t.hero.calculatorTenure}</span>
                      <span className="text-blue-400 text-sm">{loanTenure} {lang === "hi" ? "महीने" : "Months"}</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="36"
                      step="3"
                      value={loanTenure}
                      onChange={(e) => setLoanTenure(Number(e.target.value))}
                      className="w-full accent-blue-600 h-2 bg-zinc-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Calculator Outputs */}
                  <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10 text-center">
                    <div className="p-3 bg-zinc-900 rounded-2xl border border-white/5">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{t.hero.calculatorEmi}</p>
                      <p className="text-sm sm:text-base font-extrabold text-amber-400 mt-1">
                        <AnimatedCounter
                          value={calculatedEMI}
                          formatter={(v) => lang === "hi" ? `₹${v.toLocaleString()}` : `$${v.toLocaleString()}`}
                        />
                      </p>
                    </div>
                    <div className="p-3 bg-zinc-900 rounded-2xl border border-white/5">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Interest</p>
                      <p className="text-sm sm:text-base font-extrabold text-slate-200 mt-1">
                        <AnimatedCounter
                          value={totalInterest}
                          formatter={(v) => lang === "hi" ? `₹${v.toLocaleString()}` : `$${v.toLocaleString()}`}
                        />
                      </p>
                    </div>
                    <div className="p-3 bg-zinc-900 rounded-2xl border border-white/5">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Total</p>
                      <p className="text-sm sm:text-base font-extrabold text-slate-200 mt-1">
                        <AnimatedCounter
                          value={totalRepay}
                          formatter={(v) => lang === "hi" ? `₹${v.toLocaleString()}` : `$${v.toLocaleString()}`}
                        />
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab("loans");
                      setActiveStep(1);
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 font-black rounded-2xl shadow-lg hover:scale-102 transition-transform text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Instant Apply with AI Match</span>
                  </button>
                </div>
              </div>

            </div>
          </section>

          {/* Core Interactive Page Modules */}
          <AIFeatures onApplyNow={() => { setActiveTab("loans"); setActiveStep(1); }} />
          <LiveDashboard onApplyClick={() => { setActiveTab("loans"); setActiveStep(1); }} />
          <StatsSection />
          <SecuritySection currentUser={currentUser} userEmail={profileForm.emailAddress} userName={profileForm.fullName} lang={lang} />
          <TestimonialCarousel />
          <PricingSection onSelectPlan={() => { setActiveTab("loans"); setActiveStep(1); }} />

        </div>
      )}

      {/* TAB 2: AI FEATURES DIRECT VIEW */}
      {activeTab === "features" && (
        <div className="pt-24 pb-16">
          <AIFeatures onApplyNow={() => { setActiveTab("loans"); setActiveStep(1); }} />
        </div>
      )}

      {/* TAB 3: LIVE DASHBOARD DIRECT VIEW */}
      {activeTab === "dashboard" && (
        <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LiveDashboard onApplyClick={() => { setActiveTab("loans"); setActiveStep(1); }} />
        </div>
      )}

      {/* TAB 4: PRICING DIRECT VIEW */}
      {activeTab === "pricing" && (
        <div className="pt-24 pb-16">
          <PricingSection onSelectPlan={() => { setActiveTab("loans"); setActiveStep(1); }} />
        </div>
      )}

      {/* TAB 5: SECURITY & CUSTOMIZATION DIRECT VIEW */}
      {activeTab === "security" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SecurityAndPersonalizationHub lang={lang} currentUser={currentUser} />
          <FraudDetectionMonitor />
          <SecuritySection currentUser={currentUser} userEmail={profileForm.emailAddress} userName={profileForm.fullName} lang={lang} />
        </div>
      )}

      {/* TAB: SMART AUTOMATION ENGINE */}
      {activeTab === "automation" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartAutomationHub lang={lang} />
        </div>
      )}

      {/* TAB: DIGITAL RECEIPT VAULT */}
      {activeTab === "receipts" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DigitalReceiptVault lang={lang} />
        </div>
      )}

      {/* TAB: AI LIFE ASSISTANT SUITE */}
      {activeTab === "ai-copilot" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AILifeAssistantSuite lang={lang} />
        </div>
      )}

      {/* TAB: FUTURE & ENTERPRISE MODULES */}
      {activeTab === "future" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FutureModulesSuite lang={lang} />
        </div>
      )}

      {/* TAB: NEXORA BRAND & LOGO MASTERWORK */}
      {activeTab === "nexora" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NexoraLogoShowcase lang={lang} />
        </div>
      )}

      {/* TAB: SMART LOAN RECOMMENDATION */}
      {activeTab === "recommendation" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLoanRecommendation lang={lang} onApplyLoan={() => { setActiveTab("loans"); setActiveStep(1); }} />
        </div>
      )}

      {/* TAB: FINANCIAL HEALTH CENTER */}
      {activeTab === "health" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinancialHealthCenter lang={lang} />
        </div>
      )}

      {/* TAB: CUSTOMER SUPPORT & FEEDBACK */}
      {activeTab === "support" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <CustomerSupportCenter lang={lang} />
          <FeedbackHub lang={lang} />
          <AIFeedbackAnalyzer />
        </div>
      )}

      {/* TAB: FINANCIAL LEARNING CENTER */}
      {activeTab === "learn" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinancialLearningCenter lang={lang} />
        </div>
      )}

      {/* TAB: REWARDS & ENGAGEMENT */}
      {activeTab === "rewards" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RewardsHub lang={lang} />
        </div>
      )}

      {/* TAB: ENTERPRISE ADMIN COCKPIT */}
      {activeTab === "admin" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdminDashboard lang={lang} />
        </div>
      )}

      {/* TAB: PERSONAL FINANCE MANAGER (MONEY COACH) */}
      {activeTab === "pfm" && (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PersonalFinanceManager lang={lang} currentUser={currentUser} />
        </div>
      )}

      {/* TAB 6: MULTI-STEP DIGITAL LOAN APPLICATION FLOW */}
      {activeTab === "loans" && (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-4xl font-black text-white">Digital Loan Application & Verification</h2>
              <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Multi-Step AI Underwriting & Biometric Verification Portal</p>
            </div>
            <button
              onClick={() => setActiveTab("hero")}
              className="px-4 py-2 bg-zinc-900 border border-white/10 rounded-xl text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
            >
              ← Back to Home
            </button>
          </div>

          <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Section: Hero Information & Trust Indicators */}
        <div className="lg:col-span-5 space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/60 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800 text-xs font-semibold backdrop-blur-sm shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {t.hero.badge}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
            {t.hero.headline.split(". ").map((p, i) => (
              <span key={i} className="block">
                {i === 0 ? p + "." : <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 dark:from-emerald-400 dark:to-blue-400">{p}</span>}
              </span>
            ))}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            {t.hero.subheading}
          </p>

          {/* Interactive Live Loan Calculator Section */}
          <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-white/60 dark:border-slate-800 shadow-xl space-y-5">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100">{t.hero.calculatorTitle}</h3>
              </div>
              <span className="text-[10px] sm:text-xs bg-blue-100 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 px-2 py-1 rounded font-bold uppercase">
                11.5% fixed APR
              </span>
            </div>

            {/* Loan Amount Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-500 dark:text-slate-400">{t.hero.calculatorAmount}</span>
                <span className="text-emerald-700 dark:text-emerald-400 text-sm">
                  {lang === "hi" ? `₹${loanAmount.toLocaleString()}` : `$${loanAmount.toLocaleString()}`}
                </span>
              </div>
              <input
                id="loan-amount-slider"
                type="range"
                min="10000"
                max="1000000"
                step="5000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>{lang === "hi" ? "₹10,000" : "$10,000"}</span>
                <span>{lang === "hi" ? "₹10,00,000" : "$1,000,000"}</span>
              </div>
            </div>

            {/* Loan Tenure Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-500 dark:text-slate-400">{t.hero.calculatorTenure}</span>
                <span className="text-blue-700 dark:text-blue-400 text-sm">{loanTenure} {lang === "hi" ? "महीने" : "Months"}</span>
              </div>
              <input
                id="loan-tenure-slider"
                type="range"
                min="3"
                max="36"
                step="3"
                value={loanTenure}
                onChange={(e) => setLoanTenure(Number(e.target.value))}
                className="w-full accent-blue-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>3 {lang === "hi" ? "महीने" : "Mos"}</span>
                <span>36 {lang === "hi" ? "महीने" : "Mos"}</span>
              </div>
            </div>

            {/* Calculator Outputs */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/80">
                <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">{t.hero.calculatorEmi}</p>
                <p className="text-sm sm:text-base font-extrabold text-blue-600 dark:text-blue-400 mt-1">
                  <AnimatedCounter
                    value={calculatedEMI}
                    formatter={(v) => lang === "hi" ? `₹${v.toLocaleString()}` : `$${v.toLocaleString()}`}
                  />
                  <span className="text-[10px] font-normal text-slate-400">/mo</span>
                </p>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/80">
                <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Total Interest</p>
                <p className="text-sm sm:text-base font-extrabold text-slate-700 dark:text-slate-300 mt-1">
                  <AnimatedCounter
                    value={totalInterest}
                    formatter={(v) => lang === "hi" ? `₹${v.toLocaleString()}` : `$${v.toLocaleString()}`}
                  />
                </p>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/80">
                <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Total Payable</p>
                <p className="text-sm sm:text-base font-extrabold text-slate-700 dark:text-slate-300 mt-1">
                  <AnimatedCounter
                    value={totalRepay}
                    formatter={(v) => lang === "hi" ? `₹${v.toLocaleString()}` : `$${v.toLocaleString()}`}
                  />
                </p>
              </div>
            </div>

            {/* AI EMI Savings Guidance Banner */}
            <AIEmiSavingsInsightsBanner
              loanAmount={loanAmount}
              loanTenure={loanTenure}
              interestRate={interestRate}
              activeScenarioName="Active Calculator Setup"
              onApplyTenure={(newTenure) => setLoanTenure(newTenure)}
              lang={lang}
            />

            {activeStep === 0 && (
              <button
                id="apply-limit-btn"
                onClick={() => setActiveStep(1)}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-emerald-500/10 active:scale-[0.98] transition-transform text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {t.hero.calculatorAction}
              </button>
            )}
          </div>

          {/* Interactive Hero Illustration & Features */}
          <div className="p-5 bg-white/40 dark:bg-slate-900/40 border border-white/60 dark:border-slate-800 rounded-[28px] shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Onboarding Safety & Core Pillars</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-3 bg-white/80 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-900 shadow-xs">
                <LottieAnimation type="kyc" className="w-8 h-8" />
                <div>
                  <p className="text-xs font-bold">Secure KYC</p>
                  <p className="text-[9px] text-slate-400">UIDAI-Compliant Checks</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/80 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-900 shadow-xs">
                <LottieAnimation type="approval" className="w-8 h-8" />
                <div>
                  <p className="text-xs font-bold">Instant Approval</p>
                  <p className="text-[9px] text-slate-400">Automated Scoring</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/80 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-900 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold">Document OCR</p>
                  <p className="text-[9px] text-slate-400">Instant Data Capture</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/80 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-900 shadow-xs">
                <LottieAnimation type="vault" className="w-8 h-8" />
                <div>
                  <p className="text-xs font-bold">AES-256 Vault</p>
                  <p className="text-[9px] text-slate-400">Fully Encrypted Storage</p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
              <span>Partner: RBI-Regulated NBFCs</span>
              <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-emerald-500" /> SSL 256-bit</span>
            </div>
          </div>
        </div>

        {/* Right Section: Multi-Step Interactive Onboarding Pane */}
        <div className="lg:col-span-7 h-full flex flex-col space-y-6">
          <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-white/80 dark:border-slate-800/80 rounded-[32px] shadow-2xl overflow-hidden flex flex-col">
            
            {/* Header Steps Progress Stepper */}
            <div className="p-4 sm:p-6 bg-slate-50/50 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap justify-between items-center gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  Step 0{activeStep + 1} of 04
                </span>
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  {t.onboarding.stepTitle[activeStep] || "Completed"}
                </h2>
              </div>

              {/* Steps Progress Visual Dots */}
              <div className="flex items-center gap-2">
                {t.onboarding.stepLabel.map((label, index) => {
                  const isCompleted = activeStep > index;
                  const isActive = activeStep === index;
                  return (
                    <button
                      key={index}
                      id={`step-badge-${index}`}
                      onClick={() => {
                        if (index <= highestStep) {
                          setActiveStep(index);
                        }
                      }}
                      className={`relative flex flex-col items-center gap-1 ${index <= highestStep ? "cursor-pointer" : "cursor-not-allowed text-slate-300 dark:text-slate-700"}`}
                      disabled={index > highestStep}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isActive
                          ? "bg-blue-600 text-white ring-4 ring-blue-500/20"
                          : isCompleted
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-500"
                      }`}>
                        {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
                      </div>
                      <span className="hidden sm:inline text-[9px] font-bold tracking-tight text-slate-400">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 transition-all duration-500"
                style={{ width: `${(activeStep / 3) * 100}%` }}
              ></div>
            </div>

            {/* Main Interactive Wizard Step Content */}
            <div className="p-5 sm:p-8 space-y-6 max-h-[580px] overflow-y-auto">
              
              {/* STEP 0: Welcome & Collection Information */}
              {activeStep === 0 && (
                <div className="space-y-6">
                  <div className="bg-blue-50/50 dark:bg-blue-950/20 p-4 rounded-2xl border border-blue-100/50 dark:border-blue-900/50 flex gap-3">
                    <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300">{t.collect.title}</h4>
                      <p className="text-xs text-blue-600 dark:text-blue-400 leading-relaxed mt-1">{t.collect.description}</p>
                    </div>
                  </div>

                  {/* Expandable Premium Information Cards */}
                  <div className="space-y-4">
                    {/* Personal Information Expandable Card */}
                    <div className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm bg-white/40 dark:bg-slate-900/40">
                      <button
                        id="expand-personal-btn"
                        onClick={() => setExpandedCards((prev) => ({ ...prev, personal: !prev.personal }))}
                        className="w-full flex justify-between items-center p-4 text-left font-bold"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                            <User className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm">{t.collect.personalTitle}</span>
                            <span className="block text-[10px] text-slate-400 font-normal mt-0.5">5 required fields</span>
                          </div>
                        </div>
                        {expandedCards.personal ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                      
                      {expandedCards.personal && (
                        <div className="px-4 pb-4 pt-1 space-y-3 bg-white/30 dark:bg-slate-900/20 border-t border-slate-100/50 dark:border-slate-800/50">
                          <p className="text-xs text-slate-500 dark:text-slate-400">{t.collect.personalDesc}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {t.collect.personalFields.map((f, i) => (
                              <span key={i} className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 shadow-2xs">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Device Verification Expandable Card */}
                    <div className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm bg-white/40 dark:bg-slate-900/40">
                      <button
                        id="expand-device-btn"
                        onClick={() => setExpandedCards((prev) => ({ ...prev, device: !prev.device }))}
                        className="w-full flex justify-between items-center p-4 text-left font-bold"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                            <ShieldCheck className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm">{t.collect.deviceTitle}</span>
                            <span className="block text-[10px] text-slate-400 font-normal mt-0.5">Fraud prevention telemetry</span>
                          </div>
                        </div>
                        {expandedCards.device ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                      
                      {expandedCards.device && (
                        <div className="px-4 pb-4 pt-1 space-y-3 bg-white/30 dark:bg-slate-900/20 border-t border-slate-100/50 dark:border-slate-800/50">
                          <p className="text-xs text-slate-500 dark:text-slate-400">{t.collect.deviceDesc}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {t.collect.deviceFields.map((f, i) => (
                              <span key={i} className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 shadow-2xs">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Aadhaar & Identity Verification Card */}
                    <div className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm bg-white/40 dark:bg-slate-900/40">
                      <button
                        id="expand-identity-btn"
                        onClick={() => setExpandedCards((prev) => ({ ...prev, identity: !prev.identity }))}
                        className="w-full flex justify-between items-center p-4 text-left font-bold"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                            <Fingerprint className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm">{t.collect.aadhaarTitle}</span>
                            <span className="block text-[10px] text-slate-400 font-normal mt-0.5">Digital KYC and pan checklist</span>
                          </div>
                        </div>
                        {expandedCards.identity ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                      
                      {expandedCards.identity && (
                        <div className="px-4 pb-4 pt-1 space-y-3 bg-white/30 dark:bg-slate-900/20 border-t border-slate-100/50 dark:border-slate-800/50">
                          <p className="text-xs text-slate-500 dark:text-slate-400">{t.collect.aadhaarDesc}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {t.collect.aadhaarFields.map((f, i) => (
                              <span key={i} className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 shadow-2xs">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Dynamic Loan Comparison Product Profile & Tenure Split Chart */}
                  <LoanComparison
                    loanAmount={loanAmount}
                    loanTenure={loanTenure}
                    currentInterestRate={interestRate}
                    onSelectInterestRate={setInterestRate}
                    onSelectTenure={setLoanTenure}
                    lang={lang}
                  />

                  {/* Advanced Interactive EMI Loan Repayment Calculator */}
                  <AdvancedEMICalculator
                    initialAmount={loanAmount}
                    initialTenure={loanTenure}
                    initialRate={interestRate}
                    lang={lang}
                    onApplyWithConfig={(amt, ten, rate) => {
                      setLoanAmount(amt);
                      setLoanTenure(ten);
                      setInterestRate(rate);
                      setActiveStep(1);
                    }}
                  />
                </div>
              )}

              {/* STEP 1: Interactive System Permissions & Google Account Sign-In */}
              {activeStep === 1 && (
                <div className="space-y-6">
                  {/* Google Account Registration Area */}
                  <div className="p-4 bg-white/60 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{t.collect.googleTitle}</h4>
                      {googleAccount?.connected && (
                        <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded text-[9px] font-bold uppercase tracking-wider">
                          Verified Profile Linked
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.collect.googleDesc}</p>
                    
                    {googleAccount?.connected ? (
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                          <img src={googleAccount.photo} alt={googleAccount.name} className="w-10 h-10 rounded-full border border-blue-500 shadow-xs" />
                          <div>
                            <p className="text-xs font-bold">{googleAccount.name}</p>
                            <p className="text-[10px] text-slate-400">{googleAccount.email}</p>
                          </div>
                        </div>
                        <button
                          id="disconnect-google-btn"
                          onClick={handleGoogleSignIn}
                          className="px-2.5 py-1.5 bg-slate-200 hover:bg-red-50 hover:text-red-600 dark:bg-slate-800 dark:hover:bg-red-950/40 text-[10px] font-bold rounded-lg transition-all"
                        >
                          Disconnect
                        </button>
                      </div>
                    ) : (
                      <button
                        id="google-signin-btn"
                        onClick={handleGoogleSignIn}
                        className="w-full py-3 bg-white hover:bg-slate-50 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl shadow-xs transition-transform hover:scale-[1.01] active:scale-[0.99] text-xs sm:text-sm flex items-center justify-center gap-2.5"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-.14 3-.98 4.09v3.4h6.57c3.84-3.53 6.06-8.73 6.06-14.34z" />
                          <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-6.57-3.4c-1.83 1.23-4.17 1.96-6.39 1.96-4.93 0-9.11-3.33-10.6-7.8H.1v3.52c2.97 5.9 9.08 9.67 15.29 9.67z" />
                          <path fill="#FBBC05" d="M1.4 12.05a14.24 14.24 0 0 1 0-4.1V4.43H.1a23.9 23.9 0 0 0 0 11.23l6.59-3.61z" />
                          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.96 1.19 15.24 0 12 0 5.79 0 .68 3.77.1 9.67l6.59-3.52c1.49-4.47 5.67-7.4 10.6-7.4z" />
                        </svg>
                        {t.collect.googleButton}
                      </button>
                    )}
                  </div>

                  {/* System Permissions Grid */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Interactive Permissions</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {/* Camera Permission Button */}
                      <div className="p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xs flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <Camera className={`w-5 h-5 ${permissionStates.camera === "granted" ? "text-emerald-500" : "text-slate-400"}`} />
                            <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                              permissionStates.camera === "granted" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                            }`}>
                              {permissionStates.camera === "granted" ? t.onboarding.verifiedLabel : t.onboarding.deniedLabel}
                            </span>
                          </div>
                          <h5 className="text-xs font-bold">{t.collect.cameraTitle}</h5>
                          <p className="text-[10px] text-slate-500 leading-tight">Necessary for Live Selfie Match & video-KYC checks.</p>
                        </div>
                        
                        <button
                          id="btn-allow-camera"
                          onClick={requestCameraPermission}
                          className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                            permissionStates.camera === "granted"
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {permissionStates.camera === "granted" ? "✓ Granted" : t.collect.cameraButton}
                        </button>
                      </div>

                      {/* Microphone Permission Button */}
                      <div className="p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xs flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <Mic className={`w-5 h-5 ${permissionStates.microphone === "granted" ? "text-blue-500" : "text-slate-400"}`} />
                            <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                              permissionStates.microphone === "granted" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                            }`}>
                              {permissionStates.microphone === "granted" ? t.onboarding.verifiedLabel : t.onboarding.deniedLabel}
                            </span>
                          </div>
                          <h5 className="text-xs font-bold">{t.collect.micTitle}</h5>
                          <p className="text-[10px] text-slate-500 leading-tight">{t.collect.micDesc}</p>
                        </div>
                        
                        <button
                          id="btn-allow-mic"
                          onClick={requestMicrophonePermission}
                          className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                            permissionStates.microphone === "granted"
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {permissionStates.microphone === "granted" ? "✓ Granted" : t.collect.micButton}
                        </button>
                      </div>

                      {/* Photo & Media Access Button */}
                      <div className="p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xs flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <ImageIcon className={`w-5 h-5 ${permissionStates.gallery === "granted" ? "text-indigo-500" : "text-slate-400"}`} />
                            <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                              permissionStates.gallery === "granted" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                            }`}>
                              {permissionStates.gallery === "granted" ? t.onboarding.verifiedLabel : t.onboarding.deniedLabel}
                            </span>
                          </div>
                          <h5 className="text-xs font-bold">{t.collect.photoTitle}</h5>
                          <p className="text-[10px] text-slate-500 leading-tight">{t.collect.photoDesc}</p>
                        </div>
                        
                        <label className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all cursor-pointer text-center block">
                          <span>{t.collect.photoButton}</span>
                          <input
                            id="gallery-input"
                            type="file"
                            multiple
                            accept="image/*,application/pdf"
                            className="hidden"
                            onChange={triggerFileUpload}
                          />
                        </label>
                      </div>
                    </div>

                    {/* Camera Feed Stream Preview Container */}
                    {cameraStreamActive && (
                      <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
                            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
                            Live Onboarding Feed Active
                          </span>
                          <button
                            id="stop-camera-btn"
                            onClick={stopCameraStream}
                            className="text-slate-400 hover:text-white font-bold"
                          >
                            Close Stream
                          </button>
                        </div>
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
                          <video ref={videoRef} className="w-full h-full object-cover transform -scale-x-100"></video>
                          {/* Face matching alignment overlay guides */}
                          <div className="absolute inset-0 border-2 border-dashed border-blue-500/50 rounded-lg pointer-events-none flex items-center justify-center">
                            <div className="w-44 h-44 rounded-full border-2 border-dashed border-blue-500 flex items-center justify-center">
                              <span className="text-[10px] text-blue-400 font-bold uppercase bg-slate-950/80 px-2 py-1 rounded">Position Face Here</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Show selected files previews */}
                    {selectedDocs.length > 0 && (
                      <div className="p-3.5 bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 dark:border-slate-800/80 pb-2.5">
                          <div className="flex items-center gap-2">
                            <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                              <FileCheck className="w-3.5 h-3.5 text-emerald-500" />
                              Uploaded Proofs ({selectedDocs.length})
                            </p>

                            {/* Select All Toggle Button */}
                            <button
                              type="button"
                              onClick={() => {
                                if (checkedDocIndices.length === selectedDocs.length) {
                                  setCheckedDocIndices([]);
                                } else {
                                  setCheckedDocIndices(selectedDocs.map((_, i) => i));
                                }
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200/60 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                              title={checkedDocIndices.length === selectedDocs.length ? "Deselect All" : "Select All"}
                            >
                              {checkedDocIndices.length === selectedDocs.length && selectedDocs.length > 0 ? (
                                <CheckSquare className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                              ) : (
                                <Square className="w-3.5 h-3.5 text-slate-400" />
                              )}
                              <span>
                                {checkedDocIndices.length === selectedDocs.length && selectedDocs.length > 0
                                  ? "Deselect All"
                                  : "Select All"}
                              </span>
                            </button>
                          </div>

                          <div className="flex items-center gap-2 flex-wrap">
                            {/* Delete Selected Button */}
                            {checkedDocIndices.length > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedDocs((prev) => prev.filter((_, i) => !checkedDocIndices.includes(i)));
                                  if (checkedDocIndices.length === selectedDocs.length) {
                                    setOcrExtractedData(null);
                                    setAutoFilledFields([]);
                                  }
                                  setCheckedDocIndices([]);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-rose-500/10 dark:bg-rose-950/50 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-300/50 dark:border-rose-900/50 transition-all shadow-2xs"
                                title="Delete Selected Documents"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete Selected ({checkedDocIndices.length})</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => runOcrSimulation()}
                              className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                            >
                              <ScanText className="w-3 h-3" /> Re-scan OCR
                            </button>
                            <span className="text-slate-300 dark:text-slate-700">•</span>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDocs([]);
                                setCheckedDocIndices([]);
                                setOcrExtractedData(null);
                                setAutoFilledFields([]);
                              }}
                              className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors"
                            >
                              Clear All
                            </button>
                          </div>
                        </div>

                        {/* OCR Scanning Progress or Extracted Status Bar */}
                        {isOcrProcessing ? (
                          <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl space-y-1.5">
                            <div className="flex justify-between items-center text-[11px] font-bold text-blue-600 dark:text-blue-400">
                              <span className="flex items-center gap-1.5">
                                <ScanText className="w-3.5 h-3.5 animate-spin" />
                                {ocrStatusText}
                              </span>
                              <span>{ocrProgress}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-500 transition-all duration-300"
                                style={{ width: `${ocrProgress}%` }}
                              />
                            </div>
                          </div>
                        ) : ocrExtractedData ? (
                          <div className="p-2.5 bg-emerald-500/10 dark:bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                              <Sparkles className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="font-bold text-slate-800 dark:text-slate-100 text-[11px] truncate">
                                  AI OCR Extracted: <span className="text-emerald-600 dark:text-emerald-400">{ocrExtractedData.fullName}</span> ({ocrExtractedData.docName})
                                </p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                  Aadhaar: {ocrExtractedData.aadhaarNumber} • PAN: {ocrExtractedData.panCard} • Step 3 auto-filled
                                </p>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 bg-emerald-500 text-white rounded text-[9px] font-extrabold flex-shrink-0">
                              OCR Pre-filled
                            </span>
                          </div>
                        ) : null}
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedDocs.map((doc, idx) => {
                            const nameLower = doc.name.toLowerCase();
                            const isPdf = doc.type.includes("pdf") || nameLower.endsWith(".pdf");
                            const isImage = doc.type.includes("image") || /\.(jpg|jpeg|png|webp|gif|svg)$/.test(nameLower);
                            const isSpreadsheet = doc.type.includes("sheet") || doc.type.includes("csv") || doc.type.includes("excel") || /\.(xlsx|xls|csv)$/.test(nameLower);

                            const ext = nameLower.split('.').pop()?.toUpperCase() || "DOC";
                            const isChecked = checkedDocIndices.includes(idx);

                            return (
                              <div
                                key={idx}
                                className={`flex flex-col gap-2 p-2.5 rounded-xl border shadow-2xs group transition-all relative ${
                                  isChecked
                                    ? "bg-blue-50/80 dark:bg-blue-950/40 border-blue-400 dark:border-blue-600 ring-1 ring-blue-400/40"
                                    : "bg-white dark:bg-slate-950 border-slate-200/80 dark:border-slate-800/80 hover:border-blue-300 dark:hover:border-blue-800"
                                }`}
                              >
                                {/* Top Main Row: Selection, Preview Thumbnail, Title, Size & Actions */}
                                <div className="flex items-center justify-between gap-2">
                                  {/* Item checkbox selection */}
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setCheckedDocIndices((prev) =>
                                        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
                                      );
                                    }}
                                    className="p-1 rounded-lg text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex-shrink-0"
                                    title={isChecked ? "Deselect document" : "Select document"}
                                  >
                                    {isChecked ? (
                                      <CheckSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                    ) : (
                                      <Square className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-400" />
                                    )}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setPreviewModalDoc(doc);
                                      setZoomLevel(1);
                                    }}
                                    className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer flex-1 group-hover:opacity-95"
                                    title="Click to view full document preview"
                                  >
                                    {/* Thumbnail preview or file-type icon badge */}
                                    {isImage && doc.previewUrl ? (
                                      <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700/80 flex-shrink-0 bg-slate-100 dark:bg-slate-900 group-hover:ring-2 group-hover:ring-blue-500/50 transition-all">
                                        <img
                                          src={doc.previewUrl}
                                          alt={doc.name}
                                          className="w-full h-full object-cover"
                                        />
                                        <span className="absolute bottom-0 right-0 bg-blue-600 text-white text-[7px] font-black px-1 leading-tight rounded-tl">
                                          {ext}
                                        </span>
                                      </div>
                                    ) : isPdf ? (
                                      <div className="w-9 h-9 rounded-lg bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-200/50 dark:border-rose-900/50 flex flex-col items-center justify-center flex-shrink-0 group-hover:bg-rose-500/20 transition-all">
                                        <FileText className="w-4 h-4 stroke-[2px]" />
                                        <span className="text-[7px] font-black uppercase tracking-tighter text-rose-600 dark:text-rose-400 -mt-0.5">
                                          PDF
                                        </span>
                                      </div>
                                    ) : isImage ? (
                                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-900/50 flex flex-col items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-all">
                                        <ImageIcon className="w-4 h-4 stroke-[2px]" />
                                        <span className="text-[7px] font-black uppercase tracking-tighter text-blue-600 dark:text-blue-400 -mt-0.5">
                                          {ext}
                                        </span>
                                      </div>
                                    ) : isSpreadsheet ? (
                                      <div className="w-9 h-9 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/50 flex flex-col items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/20 transition-all">
                                        <FileSpreadsheet className="w-4 h-4 stroke-[2px]" />
                                        <span className="text-[7px] font-black uppercase tracking-tighter text-emerald-600 dark:text-emerald-400 -mt-0.5">
                                          {ext}
                                        </span>
                                      </div>
                                    ) : (
                                      <div className="w-9 h-9 rounded-lg bg-slate-500/10 dark:bg-slate-500/15 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800 flex flex-col items-center justify-center flex-shrink-0 group-hover:bg-slate-500/20 transition-all">
                                        <FileText className="w-4 h-4 stroke-[2px]" />
                                        <span className="text-[7px] font-black uppercase tracking-tighter text-slate-500 -mt-0.5">
                                          {ext}
                                        </span>
                                      </div>
                                    )}

                                    <div className="min-w-0 space-y-0.5">
                                      <p className="truncate text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {doc.name}
                                      </p>
                                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
                                        <span>{doc.size}</span>
                                        <span>•</span>
                                        <span className="uppercase text-[9px] font-extrabold text-blue-600 dark:text-blue-400 flex items-center gap-0.5">
                                          <Eye className="w-2.5 h-2.5" /> Preview
                                        </span>
                                      </div>
                                    </div>
                                  </button>

                                  <div className="flex items-center gap-1 flex-shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setPreviewModalDoc(doc);
                                        setZoomLevel(1);
                                      }}
                                      className="p-1 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-lg transition-all"
                                      title="Full Document Preview"
                                    >
                                      <Eye className="w-3.5 h-3.5" />
                                    </button>
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedDocs((prev) => prev.filter((_, i) => i !== idx));
                                        setCheckedDocIndices((prev) =>
                                          prev.filter((i) => i !== idx).map((i) => (i > idx ? i - 1 : i))
                                        );
                                      }}
                                      className="p-1 text-slate-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 rounded-lg transition-colors"
                                      title="Remove file"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>

                                {/* Bottom Category Tags Bar */}
                                <div className="flex items-center gap-1.5 flex-wrap pt-1.5 border-t border-slate-100 dark:border-slate-800/80 text-[10px]">
                                  <span className="text-[9px] font-extrabold uppercase text-slate-400 dark:text-slate-500 flex items-center gap-1">
                                    <Tag className="w-2.5 h-2.5 text-slate-400" /> Tags:
                                  </span>
                                  {doc.tags && doc.tags.length > 0 ? (
                                    doc.tags.map((tag, tIdx) => (
                                      <span
                                        key={tIdx}
                                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-extrabold border ${getTagBadgeStyle(
                                          tag
                                        )}`}
                                      >
                                        <span>{tag}</span>
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemoveTagFromDoc(idx, tag);
                                          }}
                                          className="hover:text-rose-500 font-bold ml-0.5 leading-none transition-colors"
                                          title={`Remove tag '${tag}'`}
                                        >
                                          ×
                                        </button>
                                      </span>
                                    ))
                                  ) : (
                                    <span className="text-[9px] text-slate-400 italic">No tags</span>
                                  )}

                                  {/* Add Tag Picker Toggle */}
                                  <div className="relative inline-block">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveTagPickerIndex(activeTagPickerIndex === idx ? null : idx);
                                        setCustomTagInput("");
                                      }}
                                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-slate-100 hover:bg-blue-50 hover:text-blue-600 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 transition-colors"
                                      title="Add custom category tag"
                                    >
                                      <Plus className="w-2.5 h-2.5" />
                                      <span>Tag</span>
                                    </button>

                                    {/* Popover / Dropdown Menu for adding Tags */}
                                    {activeTagPickerIndex === idx && (
                                      <div
                                        onClick={(e) => e.stopPropagation()}
                                        className="absolute left-0 bottom-full mb-1 z-30 w-52 p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-2 text-xs"
                                      >
                                        <div className="flex justify-between items-center pb-1 border-b border-slate-100 dark:border-slate-800">
                                          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
                                            <Tag className="w-3 h-3 text-blue-500" /> Select / Add Tag
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => setActiveTagPickerIndex(null)}
                                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold"
                                          >
                                            ✕
                                          </button>
                                        </div>

                                        {/* Quick preset tags */}
                                        <div className="flex items-center gap-1 flex-wrap">
                                          {["Work", "Personal", "Tax", "Identity", "Income", "Financial"].map((preset) => {
                                            const isAdded = (doc.tags || []).includes(preset);
                                            return (
                                              <button
                                                key={preset}
                                                type="button"
                                                onClick={() => {
                                                  if (isAdded) {
                                                    handleRemoveTagFromDoc(idx, preset);
                                                  } else {
                                                    handleAddTagToDoc(idx, preset);
                                                  }
                                                }}
                                                className={`px-2 py-0.5 rounded-md text-[9px] font-bold border transition-all ${
                                                  isAdded
                                                    ? `${getTagBadgeStyle(preset)} ring-1 ring-blue-400/50`
                                                    : "bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-950"
                                                }`}
                                              >
                                                {isAdded ? `✓ ${preset}` : `+ ${preset}`}
                                              </button>
                                            );
                                          })}
                                        </div>

                                        {/* Custom Tag Input */}
                                        <form
                                          onSubmit={(e) => {
                                            e.preventDefault();
                                            if (customTagInput.trim()) {
                                              handleAddTagToDoc(idx, customTagInput);
                                              setActiveTagPickerIndex(null);
                                            }
                                          }}
                                          className="flex items-center gap-1 pt-1.5 border-t border-slate-100 dark:border-slate-800"
                                        >
                                          <input
                                            type="text"
                                            placeholder="Custom tag..."
                                            value={customTagInput}
                                            onChange={(e) => setCustomTagInput(e.target.value)}
                                            className="flex-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] font-medium border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 dark:text-slate-100"
                                          />
                                          <button
                                            type="submit"
                                            disabled={!customTagInput.trim()}
                                            className="px-2 py-1 bg-blue-600 text-white rounded-lg text-[10px] font-extrabold hover:bg-blue-700 disabled:opacity-40 transition-colors"
                                          >
                                            Add
                                          </button>
                                        </form>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Expiry Date Control Row */}
                                <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px]">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-[9px] font-extrabold uppercase text-slate-400 dark:text-slate-500 flex items-center gap-1">
                                      <Calendar className="w-2.5 h-2.5 text-slate-400" /> Expiry:
                                    </span>
                                    <input
                                      type="date"
                                      value={doc.expiryDate || ""}
                                      onChange={(e) => handleUpdateDocExpiryDate(idx, e.target.value)}
                                      className="px-2 py-0.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    />
                                    {doc.expiryDate && (
                                      isDocExpired(doc.expiryDate) ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-black bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800/80 animate-pulse">
                                          <AlertTriangle className="w-2.5 h-2.5 text-rose-600 dark:text-rose-400" />
                                          EXPIRED
                                        </span>
                                      ) : (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-extrabold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/80">
                                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                                          Valid
                                        </span>
                                      )
                                    )}
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (isDocExpired(doc.expiryDate)) {
                                        handleUpdateDocExpiryDate(idx, "2029-12-31");
                                      } else {
                                        handleUpdateDocExpiryDate(idx, "2024-01-01");
                                      }
                                    }}
                                    className="text-[9px] font-bold text-blue-600 dark:text-blue-400 hover:underline self-start sm:self-auto"
                                  >
                                    {isDocExpired(doc.expiryDate) ? "Set Valid Date" : "Test Expired Date"}
                                  </button>
                                </div>

                                {/* Expired Warning Alert Banner */}
                                {isDocExpired(doc.expiryDate) && (
                                  <div className="p-2 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 rounded-xl flex items-center gap-2 text-rose-800 dark:text-rose-300 text-[10px]">
                                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                                    <span>
                                      <strong>Warning:</strong> Document expired on {doc.expiryDate}. Please re-upload a valid proof.
                                    </span>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Notifications Switch & Channels Preferences */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between shadow-3xs">
                      <div className="space-y-1 pr-4">
                        <h5 className="text-xs font-bold flex items-center gap-2">
                          <Bell className="w-4 h-4 text-emerald-500" />
                          {t.collect.notificationTitle}
                        </h5>
                        <p className="text-[10px] text-slate-500 leading-tight">
                          EMI updates, transaction tracking notifications, and security alerts.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          id="notification-checkbox"
                          type="checkbox"
                          checked={permissionStates.notifications}
                          onChange={(e) => {
                            setPermissionStates((prev) => ({ ...prev, notifications: e.target.checked }));
                            if (e.target.checked) {
                              setShowNotificationAlert(true);
                              setTimeout(() => setShowNotificationAlert(false), 3000);
                            }
                          }}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-300 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                      </label>
                    </div>

                    <div className="p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                      <h5 className="text-xs font-bold flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-500" />
                        {t.collect.commTitle}
                      </h5>
                      
                      <div className="flex gap-2">
                        {(["whatsapp", "sms", "email"] as const).map((ch) => (
                          <button
                            key={ch}
                            id={`comm-pref-${ch}`}
                            onClick={() => setCommPreferences((prev) => ({ ...prev, [ch]: !prev[ch] }))}
                            className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                              commPreferences[ch]
                                ? "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900"
                                : "bg-slate-50 dark:bg-slate-950 text-slate-400 border-slate-100 dark:border-slate-900"
                            }`}
                          >
                            {ch === "whatsapp" ? "WhatsApp" : ch === "sms" ? "SMS" : "Email"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {showNotificationAlert && (
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 rounded-xl border border-emerald-100 dark:border-emerald-900/50 text-[11px] font-bold flex items-center gap-2 animate-bounce">
                      <CheckCircle2 className="w-4 h-4" />
                      Dynamic Notifications Granted & Configured Successfully!
                    </div>
                  )}

                  {/* WebAuthn / Passkey Biometrics Management Panel */}
                  <PasskeyAuthManager
                    currentUser={currentUser}
                    userEmail={profileForm.emailAddress}
                    userName={profileForm.fullName}
                    lang={lang}
                    compactView={false}
                  />
                </div>
              )}

              {/* STEP 1: Loan Customization & What-If Scenario Builder */}
              {activeStep === 1 && (
                <div className="space-y-6">
                  <LoanComparison
                    loanAmount={loanAmount}
                    loanTenure={loanTenure}
                    currentInterestRate={interestRate}
                    onSelectInterestRate={(rate) => setInterestRate(rate)}
                    onSelectTenure={(tenure) => setLoanTenure(tenure)}
                    lang={lang}
                  />
                </div>
              )}

              {/* STEP 2: Declarations & PEP check */}
              {activeStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Legal Declarations Checklists</h3>

                    {/* Checkbox 1: Info accuracy */}
                    <label className="flex items-start gap-3.5 p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50/50 dark:hover:bg-slate-950/50 transition-all cursor-pointer">
                      <input
                        id="declaration-accurate"
                        type="checkbox"
                        checked={declarations.accurate}
                        onChange={(e) => setDeclarations((prev) => ({ ...prev, accurate: e.target.checked }))}
                        className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                        {t.declarations.checkAccurate}
                        <span className="text-red-500 ml-1 font-bold">*</span>
                      </span>
                    </label>

                    {/* Checkbox 2: Privacy agreement */}
                    <label className="flex items-start gap-3.5 p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:bg-slate-50/50 dark:hover:bg-slate-950/50 transition-all cursor-pointer">
                      <input
                        id="declaration-terms"
                        type="checkbox"
                        checked={declarations.terms}
                        onChange={(e) => setDeclarations((prev) => ({ ...prev, terms: e.target.checked }))}
                        className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                        {t.declarations.checkTerms}
                        <span className="text-red-500 ml-1 font-bold">*</span>
                      </span>
                    </label>

                    {/* Checkbox 3: PEP Checkbox */}
                    <div className="p-4 bg-white/40 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="flex items-start gap-3.5 cursor-pointer">
                          <input
                            id="declaration-pep"
                            type="checkbox"
                            checked={declarations.isPep}
                            onChange={(e) => {
                              setDeclarations((prev) => ({ ...prev, isPep: e.target.checked }));
                              if (e.target.checked) setShowPepDetails(true);
                            }}
                            className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                            {t.declarations.checkPep}
                          </span>
                        </label>
                        
                        <button
                          id="pep-info-dropdown-toggle"
                          onClick={() => setShowPepDetails(!showPepDetails)}
                          className="text-[10px] text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1 hover:underline"
                        >
                          {showPepDetails ? "Hide Definitions" : "View Definition"}
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showPepDetails ? "rotate-180" : ""}`} />
                        </button>
                      </div>

                      {/* Expandable Politically Exposed Person definition card */}
                      {showPepDetails && (
                        <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900 text-xs space-y-2.5 animate-fadeIn">
                          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                            <span>{t.declarations.pepInfoTitle}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed">
                            {t.declarations.pepInfoDesc}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 list-disc pl-4 text-[10px] text-slate-600 dark:text-slate-400">
                            {t.declarations.pepInfoBulletPoints.map((pt, i) => (
                              <li key={i}>{pt}</li>
                            ))}
                          </ul>
                          <p className="text-[9px] text-slate-400 font-bold italic">
                            {t.declarations.pepNote}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Finalize Profile (Enter personal details & Aadhaar/PAN Verification) */}
              {activeStep === 3 && (
                <div className="space-y-6">
                  {/* AI OCR Banner Callout */}
                  {isOcrProcessing ? (
                    <div className="p-3.5 bg-blue-500/10 dark:bg-blue-950/40 border border-blue-500/30 rounded-2xl space-y-2 animate-pulse">
                      <div className="flex justify-between items-center text-xs font-bold text-blue-600 dark:text-blue-400">
                        <span className="flex items-center gap-2">
                          <ScanText className="w-4 h-4 text-blue-500 animate-spin" />
                          {ocrStatusText}
                        </span>
                        <span>{ocrProgress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${ocrProgress}%` }} />
                      </div>
                    </div>
                  ) : ocrExtractedData ? (
                    <div className="p-3.5 bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-blue-500/15 border border-emerald-500/30 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-2xs">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Wand2 className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-extrabold text-slate-800 dark:text-slate-100 text-xs">
                              Profile Form Pre-Filled via AI OCR
                            </span>
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 bg-emerald-500 text-white rounded-full">
                              Scanned
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                            Extracted from <span className="font-bold text-blue-600 dark:text-blue-400">{ocrExtractedData.docName}</span>: Name ({ocrExtractedData.fullName}), Aadhaar, PAN & Address.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => runOcrSimulation()}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[11px] font-extrabold flex items-center gap-1.5 transition-all shadow-xs flex-shrink-0"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Re-scan OCR
                      </button>
                    </div>
                  ) : selectedDocs.length > 0 ? (
                    <div className="p-3.5 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-2xl flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs">
                        <FileSearch className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">
                          Uploaded identity proofs found ({selectedDocs.length}). Auto-extract details with AI OCR?
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => runOcrSimulation()}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 flex-shrink-0 transition-all shadow-2xs"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Run AI OCR
                      </button>
                    </div>
                  ) : null}

                  <div className="flex justify-between items-center bg-white/40 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Enter Verified Profile Details</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => runOcrSimulation()}
                        className="text-[10px] bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 px-2 py-1 rounded font-extrabold transition-all flex items-center gap-1"
                      >
                        <ScanText className="w-3 h-3" /> Simulate AI OCR
                      </button>
                      <button
                        id="quick-populate-demo-btn"
                        onClick={quickPrepopulate}
                        className="text-[10px] bg-blue-100 hover:bg-blue-200 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 px-2 py-1 rounded font-extrabold transition-all"
                      >
                        💡 Auto Fill Demo Details
                      </button>
                    </div>
                  </div>

                  {/* Form Container Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Full Name (as on PAN/Aadhaar)</label>
                        {autoFilledFields.includes("fullName") && (
                          <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> AI OCR Extracted
                          </span>
                        )}
                      </div>
                      <input
                        id="profile-fullName"
                        type="text"
                        placeholder="John Doe"
                        value={profileForm.fullName}
                        onChange={(e) => setProfileForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-950 border ${
                          formErrors.fullName ? "border-red-500" : "border-slate-200 dark:border-slate-800"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100`}
                      />
                      {formErrors.fullName && <p className="text-[10px] text-red-500 font-semibold">{formErrors.fullName}</p>}
                    </div>

                    {/* Mobile Number */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Mobile Number (Aadhaar Linked)</label>
                        {autoFilledFields.includes("mobileNumber") && (
                          <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> AI OCR Extracted
                          </span>
                        )}
                      </div>
                      <input
                        id="profile-mobileNumber"
                        type="tel"
                        placeholder="9876543210"
                        value={profileForm.mobileNumber}
                        onChange={(e) => setProfileForm((prev) => ({ ...prev, mobileNumber: e.target.value }))}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-950 border ${
                          formErrors.mobileNumber ? "border-red-500" : "border-slate-200 dark:border-slate-800"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100`}
                      />
                      {formErrors.mobileNumber && <p className="text-[10px] text-red-500 font-semibold">{formErrors.mobileNumber}</p>}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Email Address</label>
                        {autoFilledFields.includes("emailAddress") && (
                          <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> AI OCR Extracted
                          </span>
                        )}
                      </div>
                      <input
                        id="profile-emailAddress"
                        type="email"
                        placeholder="john.doe@example.com"
                        value={profileForm.emailAddress}
                        onChange={(e) => setProfileForm((prev) => ({ ...prev, emailAddress: e.target.value }))}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-950 border ${
                          formErrors.emailAddress ? "border-red-500" : "border-slate-200 dark:border-slate-800"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100`}
                      />
                      {formErrors.emailAddress && <p className="text-[10px] text-red-500 font-semibold">{formErrors.emailAddress}</p>}
                    </div>

                    {/* Date of Birth */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Date of Birth</label>
                        {autoFilledFields.includes("dob") && (
                          <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> AI OCR Extracted
                          </span>
                        )}
                      </div>
                      <input
                        id="profile-dob"
                        type="date"
                        value={profileForm.dob}
                        onChange={(e) => setProfileForm((prev) => ({ ...prev, dob: e.target.value }))}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-950 border ${
                          formErrors.dob ? "border-red-500" : "border-slate-200 dark:border-slate-800"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100`}
                      />
                      {formErrors.dob && <p className="text-[10px] text-red-500 font-semibold">{formErrors.dob}</p>}
                    </div>

                    {/* Aadhaar Number */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Aadhaar Number (12 Digit)</label>
                        {autoFilledFields.includes("aadhaarNumber") && (
                          <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> AI OCR Extracted
                          </span>
                        )}
                      </div>
                      <input
                        id="profile-aadhaarNumber"
                        type="text"
                        placeholder="1234 5678 9012"
                        value={profileForm.aadhaarNumber}
                        onChange={(e) => setProfileForm((prev) => ({ ...prev, aadhaarNumber: e.target.value }))}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-950 border ${
                          formErrors.aadhaarNumber ? "border-red-500" : "border-slate-200 dark:border-slate-800"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100`}
                      />
                      {formErrors.aadhaarNumber && <p className="text-[10px] text-red-500 font-semibold">{formErrors.aadhaarNumber}</p>}
                    </div>

                    {/* PAN Card */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400">PAN Card Number</label>
                        {autoFilledFields.includes("panCard") && (
                          <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> AI OCR Extracted
                          </span>
                        )}
                      </div>
                      <input
                        id="profile-panCard"
                        type="text"
                        placeholder="ABCDE1234F"
                        value={profileForm.panCard}
                        onChange={(e) => setProfileForm((prev) => ({ ...prev, panCard: e.target.value.toUpperCase() }))}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-950 border ${
                          formErrors.panCard ? "border-red-500" : "border-slate-200 dark:border-slate-800"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100`}
                      />
                      {formErrors.panCard && <p className="text-[10px] text-red-500 font-semibold">{formErrors.panCard}</p>}
                    </div>
                  </div>

                  {/* Current Address Fullwidth */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Current Residential Address</label>
                      {autoFilledFields.includes("address") && (
                        <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                          <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> AI OCR Extracted
                        </span>
                      )}
                    </div>
                    <textarea
                      id="profile-address"
                      rows={2}
                      placeholder="Street No, Area, District, State, Pincode"
                      value={profileForm.address}
                      onChange={(e) => setProfileForm((prev) => ({ ...prev, address: e.target.value }))}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-950 border ${
                        formErrors.address ? "border-red-500" : "border-slate-200 dark:border-slate-800"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100`}
                    />
                    {formErrors.address && <p className="text-[10px] text-red-500 font-semibold">{formErrors.address}</p>}
                  </div>

                  {/* Selfie & Video KYC Scanner Segment */}
                  <div className="p-4 bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border border-slate-800 text-white space-y-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        Secure Facial Match Sandbox
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowSelfieProTips(true)}
                          className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <Lightbulb className="w-3 h-3 fill-amber-300 text-slate-950" />
                          <span>Pro-Tips Guidance</span>
                        </button>
                        {ocrVerified && (
                          <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded text-[9px] font-bold">
                            Matched
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      <div className="sm:col-span-5 flex flex-col items-center justify-center">
                        {/* Biometric Sandbox Camera Frame with Liveness Check Status Pulse */}
                        <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-3xl flex flex-col items-center gap-2.5 shadow-inner">
                          {selfieCaptured ? (
                            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-emerald-500 shadow-lg shadow-emerald-500/20">
                              <img src={selfieCaptured} alt="Selfie preview" className="w-full h-full object-cover" />
                              <button
                                id="retake-selfie-btn"
                                onClick={() => setSelfieCaptured(null)}
                                className="absolute bottom-0 inset-x-0 bg-slate-950/80 hover:bg-slate-950 text-[9px] text-white py-1 text-center font-bold cursor-pointer"
                              >
                                Retake
                              </button>
                            </div>
                          ) : (
                            <div className={`w-28 h-28 rounded-full bg-slate-800/90 border-4 ${isScanningSelfie ? "border-cyan-400 animate-pulse shadow-lg shadow-cyan-500/30" : "border-slate-700"} flex flex-col items-center justify-center text-center p-2 relative`}>
                              {isScanningSelfie ? (
                                <RefreshCw className="w-6 h-6 text-cyan-400 animate-spin" />
                              ) : (
                                <>
                                  <Camera className="w-6 h-6 text-slate-400" />
                                  <span className="text-[9px] text-slate-400 mt-1.5 font-bold uppercase">No Selfie</span>
                                </>
                              )}
                            </div>
                          )}

                          {/* Liveness Check Status Pulse Indicator */}
                          <div className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-full flex items-center gap-2 shadow-md">
                            <span className="relative flex h-2.5 w-2.5">
                              <span
                                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                                  isScanningSelfie ? "bg-cyan-400" : "bg-emerald-400"
                                }`}
                              />
                              <span
                                className={`relative inline-flex rounded-full h-2.5 w-2.5 transition-colors duration-500 ${
                                  isScanningSelfie ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                                }`}
                              />
                            </span>
                            <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-200">
                              Liveness Check:{" "}
                              <span className={isScanningSelfie ? "text-cyan-400 animate-pulse" : "text-emerald-400"}>
                                {isScanningSelfie ? "Analyzing..." : "Active"}
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-7 space-y-2.5 text-center sm:text-left">
                        <h6 className="text-xs font-bold flex items-center justify-center sm:justify-start gap-1.5">
                          <span>Facial Biometric Match Validation</span>
                          <span className="text-[9px] bg-blue-500/20 text-blue-300 border border-blue-500/30 px-1.5 py-0.2 rounded font-mono">v3.2 AI</span>
                        </h6>
                        <p className="text-[10px] text-slate-400 leading-relaxed">
                          We run a neural matching score of your selfie capture against PAN card photo registry systems.
                        </p>

                        {/* Live Guidance Banner */}
                        <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[10px] text-amber-200 space-y-1 text-left">
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                              <Lightbulb className="w-3.5 h-3.5 fill-amber-300 text-slate-950" />
                              Biometric Quality Tips
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowSelfieProTips(true)}
                              className="text-[9px] underline font-bold text-amber-300 hover:text-white"
                            >
                              Expand
                            </button>
                          </div>
                          <p className="text-slate-300 leading-tight">
                            ✨ <strong>Ensure even lighting</strong> & <strong>remove glasses</strong> or hats for a &gt;98% match confidence.
                          </p>
                        </div>
                        
                        {!selfieCaptured ? (
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              id="scan-selfie-btn"
                              disabled={isScanningSelfie}
                              onClick={startSelfieScan}
                              className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-blue-600 hover:opacity-90 font-bold rounded-xl text-[11px] shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                            >
                              <Camera className="w-3.5 h-3.5" />
                              {isScanningSelfie ? "Scanning Face biometric..." : "Start Selfie Scan"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowSelfieProTips(true)}
                              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                              <span>Pro-Tips</span>
                            </button>
                          </div>
                        ) : (
                          <div className="bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-900/60 text-left space-y-1.5">
                            <div className="flex justify-between items-center text-[10px]">
                              <span className="text-emerald-300 font-bold">Biometric Match Score</span>
                              <span className="text-emerald-300 font-extrabold">{faceMatchScore}% Quality Match</span>
                            </div>
                            <div className="w-full bg-emerald-900/40 h-1.5 rounded-full">
                              <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${faceMatchScore}%` }}></div>
                            </div>
                            <p className="text-[9px] text-emerald-400 italic font-semibold">Matched successfully with UIDAI registry databases.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Selfie Pro-Tips Overlay Modal */}
                  <SelfieProTipsOverlay
                    isOpen={showSelfieProTips}
                    isScanning={isScanningSelfie}
                    onClose={() => setShowSelfieProTips(false)}
                    onStartScan={startSelfieScan}
                    lang={lang}
                  />

                  {/* Loan Repayment Visualization Charts */}
                  <LoanRepaymentCharts
                    loanAmount={loanAmount}
                    loanTenure={loanTenure}
                    interestRate={interestRate}
                    calculatedEMI={calculatedEMI}
                    totalInterest={totalInterest}
                    totalRepay={totalRepay}
                    lang={lang}
                  />
                </div>
              )}

              {/* STEP 4: Completed Onboarding Success Screen */}
              {activeStep === 4 && (
                <div className="space-y-6 text-center py-4 sm:py-8">
                  <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center mx-auto shadow-lg text-emerald-600 dark:text-emerald-400 animate-bounce">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 dark:from-emerald-400 dark:to-blue-400">
                      {t.onboarding.successTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
                      {t.onboarding.successDesc}
                    </p>
                  </div>

                  {/* Premium Animated Dashboard Statistics Counters */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-2 pb-1 text-left">
                    {/* Stat Card 1: Active Loan Amount */}
                    <div className="p-4 bg-white/50 dark:bg-slate-900/40 border border-slate-150/80 dark:border-slate-800/80 rounded-2xl shadow-3xs flex items-center gap-3.5 transform hover:scale-[1.01] transition-transform">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                        <Coins className="w-5 h-5 stroke-[2px]" />
                      </div>
                      <div>
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest leading-none">
                          Active Loan Amount
                        </p>
                        <h4 className="text-base sm:text-lg font-black text-slate-800 dark:text-slate-100 mt-1.5 leading-none">
                          <AnimatedCounter
                            value={loanAmount}
                            formatter={(v) => lang === "hi" ? `₹${v.toLocaleString()}` : `$${v.toLocaleString()}`}
                          />
                        </h4>
                        <p className="text-[10px] text-emerald-500 font-bold mt-1.5 flex items-center gap-1 leading-none">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                          Sanctioned & Active
                        </p>
                      </div>
                    </div>

                    {/* Stat Card 2: EMI Next Due Date */}
                    <div className="p-4 bg-white/50 dark:bg-slate-900/40 border border-slate-150/80 dark:border-slate-800/80 rounded-2xl shadow-3xs flex items-center gap-3.5 transform hover:scale-[1.01] transition-transform">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 stroke-[2px]" />
                      </div>
                      <div>
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest leading-none">
                          EMI Next Due Date
                        </p>
                        <h4 className="text-base sm:text-lg font-black text-slate-800 dark:text-slate-100 mt-1.5 leading-none">
                          {lang === "hi" ? "14 अगस्त 2026" : "14 Aug 2026"}
                        </h4>
                        <p className="text-[10px] text-blue-500 font-bold mt-1.5 leading-none">
                          <span className="font-extrabold">
                            <AnimatedCounter value={30} formatter={(v) => `${v}`} />
                          </span> {lang === "hi" ? " दिन शेष" : " Days Remaining"}
                        </p>
                      </div>
                    </div>

                    {/* Stat Card 3: Rewards Balance */}
                    <div className="p-4 bg-white/50 dark:bg-slate-900/40 border border-slate-150/80 dark:border-slate-800/80 rounded-2xl shadow-3xs flex items-center gap-3.5 transform hover:scale-[1.01] transition-transform">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/10 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                        <Award className="w-5 h-5 stroke-[2px]" />
                      </div>
                      <div>
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest leading-none">
                          Rewards Balance
                        </p>
                        <h4 className="text-base sm:text-lg font-black text-slate-800 dark:text-slate-100 mt-1.5 leading-none">
                          <AnimatedCounter
                            value={Math.round(loanAmount * 0.05)}
                            formatter={(v) => `${v.toLocaleString()}`}
                          />
                          <span className="text-[10px] text-slate-400 font-normal ml-1">pts</span>
                        </h4>
                        <p className="text-[10px] text-purple-500 font-bold mt-1.5 leading-none">
                          Earned on setup
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Simulated Approved Credit Card Limit Box */}
                  <div className="max-w-md mx-auto bg-gradient-to-br from-emerald-500 to-blue-600 rounded-[28px] p-0.5 shadow-2xl relative overflow-hidden transform hover:scale-[1.01] transition-transform">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                    <div className="bg-slate-900/95 rounded-[27px] p-6 text-white text-left space-y-5">
                      
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-widest">Pre-Approved Sanctioned Limit</p>
                          <h4 className="text-3xl font-extrabold mt-1">
                            {lang === "hi" ? `₹${loanAmount.toLocaleString()}` : `$${loanAmount.toLocaleString()}`}
                          </h4>
                        </div>
                        <div className="w-12 h-8 bg-white/10 rounded-lg flex items-center justify-center border border-white/10 font-bold text-xs tracking-wider">
                          Apex
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
                        <div>
                          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Estimated EMI</p>
                          <p className="font-extrabold text-emerald-400 text-sm">
                            {lang === "hi" ? `₹${calculatedEMI.toLocaleString()}` : `$${calculatedEMI.toLocaleString()}`}
                            <span className="text-[10px] text-slate-400 font-normal">/mo</span>
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Interest Rate</p>
                          <p className="font-extrabold text-white text-sm">11.5% fixed APR</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Applicant Name</p>
                          <p className="font-extrabold text-white truncate max-w-[150px]">{profileForm.fullName || "Kishu Kishor"}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Application ID</p>
                          <p className="font-mono text-[10px] text-slate-300 font-bold uppercase">APX-4928-2026</p>
                        </div>
                      </div>

                      <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center gap-2.5 text-[10px] text-slate-300">
                        <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                        <span>All funds are sanctioned via RBI authorized partner NBFCs. Digitally signed via electronic consent certificates.</span>
                      </div>
                    </div>
                  </div>

                  {/* Loan Repayment Visualization Charts */}
                  <div className="max-w-3xl mx-auto text-left">
                    <LoanRepaymentCharts
                      loanAmount={loanAmount}
                      loanTenure={loanTenure}
                      interestRate={interestRate}
                      calculatedEMI={calculatedEMI}
                      totalInterest={totalInterest}
                      totalRepay={totalRepay}
                      lang={lang}
                    />
                  </div>

                  {/* Actions Area */}
                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                    <button
                      id="btn-download-pdf"
                      onClick={() => alert("Downloading secure credit onboarding certificate PDF...")}
                      className="px-5 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 font-bold rounded-xl text-xs flex items-center justify-center gap-2 text-slate-700 dark:text-slate-300 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download Consent Certificate
                    </button>
                    <button
                      id="btn-start-over"
                      onClick={() => {
                        setActiveStep(0);
                        setHighestStep(0);
                        setSelfieCaptured(null);
                        setFormErrors({});
                        setProfileForm({
                          fullName: "",
                          mobileNumber: "",
                          emailAddress: "",
                          dob: "",
                          address: "",
                          aadhaarNumber: "",
                          panCard: "",
                        });
                        setDeclarations({
                          accurate: false,
                          terms: false,
                          isPep: false,
                        });
                        setPermissionStates({
                          camera: "idle",
                          microphone: "idle",
                          gallery: "idle",
                          notifications: false,
                        });
                      }}
                      className="px-5 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Apply For New Loan Limits
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Bottom Actions Console */}
            {activeStep < 4 && (
              <div className="p-4 sm:p-6 bg-white/90 dark:bg-slate-950/90 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
                {activeStep > 0 ? (
                  <button
                    id="btn-back"
                    onClick={handlePrevStep}
                    className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-2xl transition-colors text-xs sm:text-sm"
                  >
                    {t.onboarding.btnBack}
                  </button>
                ) : (
                  <button
                    id="btn-learn-more"
                    onClick={() => alert("Apex Lend utilizes advanced multi-layered TLS/SSL security protocols to evaluate micro-loans instantly without hard bureau scoring impact.")}
                    className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-2xl transition-colors text-xs sm:text-sm"
                  >
                    {t.hero.ctaLearnMore}
                  </button>
                )}

                <button
                  id="btn-continue"
                  onClick={handleNextStep}
                  className="flex-[1.8] py-3.5 bg-gradient-to-r from-emerald-500 to-blue-600 hover:opacity-95 text-white font-extrabold rounded-2xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-transform text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  {activeStep === 3 ? (
                    <>
                      <ShieldCheck className="w-4.5 h-4.5" />
                      {t.onboarding.btnComplete}
                    </>
                  ) : (
                    <>
                      {t.onboarding.btnNext}
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Privacy Notice Glass Card - Bottom highlighting */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="p-6 bg-slate-900/90 dark:bg-slate-950/90 rounded-[28px] text-white border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-44 h-44 bg-blue-600/10 rounded-full blur-2xl"></div>
          
          <div className="space-y-3 md:max-w-3xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                {t.privacyNotice.title}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.privacyNotice.notice1}
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {t.privacyNotice.notice2}
            </p>
          </div>

          <div className="flex flex-row md:flex-col gap-3 flex-shrink-0 w-full md:w-auto">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Displaying comprehensive encrypted Privacy Policy rules..."); }}
              className="flex-1 text-center md:text-right text-[10px] font-bold text-slate-300 hover:text-white uppercase tracking-widest border border-white/10 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
            >
              {t.privacyNotice.linkPrivacy}
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Displaying client terms & conditions agreement definitions..."); }}
              className="flex-1 text-center md:text-right text-[10px] font-bold text-slate-300 hover:text-white uppercase tracking-widest border border-white/10 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
            >
              {t.privacyNotice.linkTerms}
            </a>
          </div>
        </div>
      </section>

      {/* Corporate Partner Badges & SSL Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap justify-center items-center gap-6 sm:gap-8 opacity-65 text-xs font-bold text-slate-400 uppercase tracking-widest">
        <span>ISO 27001 Certified</span>
        <span className="hidden sm:inline">•</span>
        <span>RBI Compliant Architecture</span>
        <span className="hidden sm:inline">•</span>
        <span>PCI-DSS Encryption Vault</span>
        <span className="hidden sm:inline">•</span>
        <span>256-bit AES Handshake</span>
      </section>
        </div>
      )}

      {/* Global Luxury FinTech Footer */}
      <Footer />

      {/* DOCUMENT PREVIEW MODAL */}
      {previewModalDoc && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-950/80">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 stroke-[2.2px]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100 truncate">
                      {previewModalDoc.name}
                    </h3>
                    {(() => {
                      const meta = getDocCopyMetadata(previewModalDoc.name, previewModalDoc.type);
                      return (
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border shadow-2xs ${meta.badgeClass}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                          {meta.type}
                        </span>
                      );
                    })()}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    <span className="font-bold text-blue-600 dark:text-blue-400 uppercase">{previewModalDoc.size}</span>
                    <span>•</span>
                    <span className="hidden sm:inline">Encrypted KYC Identity Proof</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Sealed in Vault
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {previewModalDoc.previewUrl && (
                  <div className="hidden sm:flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800/60 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.max(0.75, z - 0.25))}
                      className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300 transition-colors"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] font-mono font-bold px-1 text-slate-600 dark:text-slate-300">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.min(2.5, z + 0.25))}
                      className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300 transition-colors"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {previewModalDoc.previewUrl && (
                  <a
                    href={previewModalDoc.previewUrl}
                    download={previewModalDoc.name}
                    className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl transition-colors"
                    title="Download Document"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewModalDoc(null)}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-950/50 text-slate-400 hover:text-red-500 rounded-xl transition-colors"
                  title="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body Preview Content */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-950/5 dark:bg-slate-950/40 flex flex-col items-center justify-center min-h-[300px]">
              {previewModalDoc.previewUrl ? (
                <div className="relative overflow-auto max-w-full max-h-[60vh] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg bg-slate-900 flex items-center justify-center p-2">
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm text-white text-[10px] font-mono px-2.5 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 z-10">
                    {(() => {
                      const meta = getDocCopyMetadata(previewModalDoc.name, previewModalDoc.type);
                      return (
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${meta.badgeClass}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                          {meta.type}
                        </span>
                      );
                    })()}
                  </div>
                  <img
                    src={previewModalDoc.previewUrl}
                    alt={previewModalDoc.name}
                    style={{ transform: `scale(${zoomLevel})`, transformOrigin: "center center" }}
                    className="max-h-[50vh] w-auto object-contain transition-transform duration-150 rounded-xl"
                  />
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-sm text-white text-[10px] font-mono px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Watermarked for Aqenix KYC Verification</span>
                  </div>
                </div>
              ) : (
                /* High Fidelity Document View Mockup for PDF / Identity Docs */
                <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-5 text-slate-800 dark:text-slate-200 relative overflow-hidden">
                  {/* Header / Watermark stamp */}
                  <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-500" />
                        <span className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-slate-100">
                          Official Identity Proof Document
                        </span>
                      </div>
                      <p className="text-[10px] font-mono text-slate-400">
                        FILE: {previewModalDoc.name} ({previewModalDoc.size})
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-full text-[10px] font-extrabold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> VERIFIED BY AI OCR
                      </span>
                      {(() => {
                        const meta = getDocCopyMetadata(previewModalDoc.name, previewModalDoc.type);
                        return (
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold border flex items-center gap-1 ${meta.badgeClass}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                            {meta.type}
                          </span>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Extracted / Document Summary Card inside Modal */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Document Owner</p>
                      <p className="font-extrabold text-slate-900 dark:text-slate-100">
                        {ocrExtractedData?.fullName || currentUser?.displayName || "Kishu Kishor"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Document Classification</p>
                      <p className="font-extrabold text-blue-600 dark:text-blue-400 uppercase">
                        Aadhaar / Identity Proof
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Identity ID / Serial</p>
                      <p className="font-mono font-bold text-slate-800 dark:text-slate-200">
                        {ocrExtractedData?.aadhaarNumber || "6839 2041 8293"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">OCR Copy Detection</p>
                      {(() => {
                        const meta = getDocCopyMetadata(previewModalDoc.name, previewModalDoc.type);
                        return (
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold border mt-0.5 ${meta.badgeClass}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                            {meta.type}
                          </span>
                        );
                      })()}
                    </div>
                    <div className="sm:col-span-2 pt-1 border-t border-slate-200/60 dark:border-slate-800/80">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1">
                        <Tag className="w-2.5 h-2.5 text-blue-500" /> Assigned Category Tags
                      </p>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {previewModalDoc.tags && previewModalDoc.tags.length > 0 ? (
                          previewModalDoc.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold border ${getTagBadgeStyle(
                                tag
                              )}`}
                            >
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] text-slate-400 italic">No category tags assigned</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Simulated Document Preview Page Graphics */}
                  <div className="p-4 bg-slate-100 dark:bg-slate-950 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 space-y-2 text-center">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                      <FileCheck className="w-6 h-6 stroke-[2px]" />
                    </div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Document Rendered & Sealed in Digital Vault
                    </p>
                    <p className="text-[10px] text-slate-400 max-w-sm mx-auto">
                      This document is secured with end-to-end encryption. All extracted fields are pre-filled into Step 3 profile verification.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span>AI OCR & Security Encryption Engine Active</span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewModalDoc(null);
                    runOcrSimulation();
                  }}
                  className="flex-1 sm:flex-none px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5"
                >
                  <ScanText className="w-3.5 h-3.5" /> Run OCR on this File
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewModalDoc(null)}
                  className="flex-1 sm:flex-none px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HIGH FIDELITY PROCESS DIGITAL KYC VERIFYING POPUP MODAL */}
      {isVerifyingFinal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl text-center">
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto shadow-md">
              <RefreshCw className="w-8 h-8 animate-spin" />
            </div>

            <div className="space-y-2">
              <h4 className="text-lg font-bold">{t.onboarding.verificationInProgress}</h4>
              <p className="text-xs text-slate-400">Please do not refresh or close this tab. Our AI validation engine is sealing your secure vaults.</p>
            </div>

            {/* Circular or linear status indicator */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 transition-all duration-300"
                style={{ width: `${verificationProgressStep}%` }}
              ></div>
            </div>

            {/* High fidelity real-time logs terminal screen */}
            <div className="bg-slate-950 text-emerald-400 font-mono text-[10px] text-left p-4 rounded-xl border border-slate-800 space-y-1.5 h-36 overflow-y-auto">
              {verificationLogs.map((log, idx) => (
                <div key={idx} className="flex gap-1.5 items-start">
                  <span className="text-blue-400 select-none">❯</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
