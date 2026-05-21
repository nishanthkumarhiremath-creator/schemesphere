export type SupportedLanguage = {
  code: string;
  speechCode: string;
  label: string;
  nativeLabel: string;
};

export const supportedLanguages: SupportedLanguage[] = [
  { code: "en", speechCode: "en-IN", label: "English", nativeLabel: "English" },
  { code: "hi", speechCode: "hi-IN", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "kn", speechCode: "kn-IN", label: "Kannada", nativeLabel: "ಕನ್ನಡ" },
  { code: "ta", speechCode: "ta-IN", label: "Tamil", nativeLabel: "தமிழ்" },
  { code: "te", speechCode: "te-IN", label: "Telugu", nativeLabel: "తెలుగు" },
  { code: "ml", speechCode: "ml-IN", label: "Malayalam", nativeLabel: "മലയാളം" },
  { code: "bn", speechCode: "bn-IN", label: "Bengali", nativeLabel: "বাংলা" },
  { code: "mr", speechCode: "mr-IN", label: "Marathi", nativeLabel: "मराठी" },
  { code: "gu", speechCode: "gu-IN", label: "Gujarati", nativeLabel: "ગુજરાતી" },
  { code: "or", speechCode: "or-IN", label: "Odia", nativeLabel: "ଓଡ଼ିଆ" },
  { code: "pa", speechCode: "pa-IN", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ" },
  { code: "as", speechCode: "as-IN", label: "Assamese", nativeLabel: "অসমীয়া" }
];

export const defaultLanguage = "en";
