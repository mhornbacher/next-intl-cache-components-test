export const Languages = [
  "ar-AE",
  "en-US",
  "es-US",
  "fr-FR",
  "ko-KR",
  "pt-PT",
  "ru-RU",
  "zh-CN",
  "zh-TW",
] as const;

export type Language = (typeof Languages)[number];
export type { Messages } from "./translator";
