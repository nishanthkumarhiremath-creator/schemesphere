export async function translateText(text: string, target: string): Promise<string> {
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey || target === "en") return text;
  const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: text, target, format: "text" })
  });
  if (!response.ok) return text;
  const payload = (await response.json()) as { data?: { translations?: { translatedText?: string }[] } };
  return payload.data?.translations?.[0]?.translatedText ?? text;
}
