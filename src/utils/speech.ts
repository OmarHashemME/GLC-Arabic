export interface SpeechVoiceLike {
  lang: string;
  name?: string;
  default?: boolean;
}

/**
 * Selects the best available Arabic TTS voice from Web Speech API voices.
 * Priority: exact/regional Modern Standard Arabic (`ar-SA`), then `ar-EG` / `ar-001`,
 * then any `ar*` locale voice.
 */
export function selectArabicVoice<T extends SpeechVoiceLike>(voices: T[]): T | null {
  if (!voices || voices.length === 0) return null;

  const normalized = voices.map((v) => ({
    voice: v,
    lang: (v.lang || '').toLowerCase().replace('_', '-'),
  }));

  const exactSa = normalized.find((item) => item.lang === 'ar-sa');
  if (exactSa) return exactSa.voice;

  const standardAr = normalized.find(
    (item) => item.lang === 'ar-001' || item.lang === 'ar'
  );
  if (standardAr) return standardAr.voice;

  const anyArabic = normalized.find((item) => item.lang.startsWith('ar-'));
  if (anyArabic) return anyArabic.voice;

  return null;
}

export function isWebSpeechAvailable(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}
