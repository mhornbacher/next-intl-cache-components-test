import { Language } from './types';

// https://en.wikipedia.org/wiki/Right-to-left
// https://tc39.es/ecma402/#sec-language-tags
// https://www.unicode.org/cldr/charts/46/supplemental/languages_and_scripts.html
const RTL_SCRIPTS = new Set([
  'Arab' /* 'العربية', Arabic */,
  'Syrc' /* ܐܠܦ ܒܝܬ ܣܘܪܝܝܐ, Syriac */,
  'Samr' /* ࠊࠋࠁࠓ, Samaritan */,
  'Mand' /* ࡀ ࡁࡀ ࡂࡀ, Mandaic */,
  'Thaa' /* ތާނަ, Divehi */,
  'Mend' /* 𞠀𞠁𞠂, Mende Kikakui */,
  'Nkoo' /* ߒߞߏ, N'Ko, Bambara */,
  'Adlm' /* '𞤀𞤣𞤤𞤢𞤲𞤼𞤢𞥄𞤤𞤢𞥄', Adlam */,
  'Rohg' /* 𐴌𐴟𐴇𐴥𐴝𐴚𐴒𐴙𐴝, Hanifi Rohingya */,
  'Hebr' /* 'עברית', Hebrew */,
]);
const RTL_LANGS = new Set([
  'ae' /* Avestan */,
  'ar' /* 'العربية', Arabic */,
  'arc' /* Aramaic */,
  'bcc' /* 'بلوچی مکرانی', Southern Balochi */,
  'bqi' /* 'بختياري', Bakthiari */,
  'ckb' /* 'Soranî / کوردی', Sorani */,
  'dv' /* Dhivehi */,
  'fa' /* 'فارسی', Persian */,
  'glk' /* 'گیلکی', Gilaki */,
  'he' /* 'עברית', Hebrew */,
  'ku' /* 'Kurdî / كوردی', Kurdish */,
  'mzn' /* 'مازِرونی', Mazanderani */,
  'nqo' /* N'Ko */,
  'pnb' /* 'پنجابی', Western Punjabi */,
  'prs' /* 'دری', Darī */,
  'ps' /* 'پښتو', Pashto, */,
  'sd' /* 'سنڌي', Sindhi */,
  'ug' /* 'Uyghurche / ئۇيغۇرچە', Uyghur */,
  'ur' /* 'اردو', Urdu */,
  'yi' /* 'ייִדיש', Yiddish */,
]);

/**
 * Determines if a locale is read right to left using [Intl.Locale]{@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale}.
 */
export function dir(localeString: string) {
  // If the Intl.Locale API is available, use it to get the locale's text direction.
  if (Intl.Locale) {
    const locale = new Intl.Locale(localeString).maximize();

    // Use the text info object to get the direction if possible.
    // As of 2025 this is available in Safari, Chrome & Node.js but not in Firefox.
    // See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTextInfo
    // prettier-ignore
    // @ts-expect-error: getTextInfo is not yet in the TypeScript types.
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTextInfo
    const textInfo = typeof locale.getTextInfo === "function" ? locale.getTextInfo() : locale.textInfo;
    if (textInfo) {
      return textInfo.direction === 'rtl' ? 'rtl' : 'ltr';
    }

    // Fallback: guess using the script.
    // This is more accurate than guessing by language, since languages can be written in multiple scripts.
    if (locale.script) {
      return RTL_SCRIPTS.has(locale.script) ? 'rtl' : 'ltr';
    }
  }

  // If not, just guess by the language (first part of the locale)
  const lang = localeString.split('-')[0];
  return lang && RTL_LANGS.has(lang) ? 'rtl' : 'ltr';
}

/**
 * Get the native name of the language
 * @param lang - The language to get the native name of
 * @returns The language name in the language itself
 */
export function nativeLanguageName(lang: Language): string {
  switch (lang) {
    case 'ar-AE':
      return 'اَلْعَرَبِيَّةُ';
    case 'en-US':
      return 'English';
    case 'es-US':
      return 'Español';
    case 'fr-FR':
      return 'Français';
    case 'ko-KR':
      return '한국어';
    case 'pt-PT':
      return 'Português';
    case 'ru-RU':
      return 'Русский';
    case 'zh-CN':
      return '中文';
    case 'zh-TW':
      return '繁體中文';
  }
}
