import type { Language } from './types';

import arAE from './locales/ar-AE.json' with { type: 'json' };
import enUS from './locales/en-US.json' with { type: 'json' };
import esUS from './locales/es-US.json' with { type: 'json' };
import frFR from './locales/fr-FR.json' with { type: 'json' };
import koKR from './locales/ko-KR.json' with { type: 'json' };
import ptPT from './locales/pt-PT.json' with { type: 'json' };
import ruRU from './locales/ru-RU.json' with { type: 'json' };
import zhCN from './locales/zh-CN.json' with { type: 'json' };
import zhTW from './locales/zh-TW.json' with { type: 'json' };

export type Messages = typeof enUS;

// we validate this via ICU validation
export const messages = {
  'ar-AE': arAE as Messages,
  'en-US': enUS as Messages,
  'es-US': esUS as Messages,
  'fr-FR': frFR as Messages,
  'ko-KR': koKR as Messages,
  'pt-PT': ptPT as Messages,
  'ru-RU': ruRU as Messages,
  'zh-CN': zhCN as Messages,
  'zh-TW': zhTW as Messages,
} satisfies Record<Language, Messages>;

/** get the messages as a raw object */
export function getMessages(locale: Language): Messages {
  return (messages[locale] as typeof enUS) || messages['en-US'];
}
