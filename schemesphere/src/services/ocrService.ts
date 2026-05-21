export type DocumentAnalysis = {
  documentType: string;
  fields: Record<string, string>;
  warnings: string[];
};

export function analyseExtractedText(text: string): DocumentAnalysis {
  const lower = text.toLowerCase();
  const documentType = lower.includes("income") ? "Income certificate" : lower.includes("caste") ? "Caste certificate" : lower.includes("aadhaar") ? "Aadhaar" : "Unknown document";
  const warnings: string[] = [];
  if (lower.includes("expired")) warnings.push("The document appears to mention expiry.");
  if (text.trim().length < 30) warnings.push("The extracted text is short. Upload a clearer image if possible.");
  return {
    documentType,
    fields: {
      detectedName: extractAfter(text, "Name"),
      detectedNumber: extractAfter(text, "No")
    },
    warnings
  };
}

function extractAfter(text: string, label: string): string {
  const expression = new RegExp(`${label}\\s*[:\\-]?\\s*([^\\n,]+)`, "i");
  return expression.exec(text)?.[1]?.trim() ?? "";
}
