import en from "../../messages/en.json";

type MessageKey = keyof typeof en;
const dictionary: Record<string, string> = en;

export function t(key: MessageKey): string {
  return dictionary[key] ?? key;
}

export type TranslationKey = MessageKey;
