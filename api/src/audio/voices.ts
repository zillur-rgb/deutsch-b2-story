/** Gemini voices the app may ask for. Each character of the story has its own. */
export const VOICES = ['Achird', 'Aoede', 'Gacrux', 'Puck', 'Charon', 'Kore', 'Sulafat', 'Orus', 'Leda', 'Despina', 'Zephyr', 'Fenrir', 'Vindemiatrix', 'Autonoe', 'Algenib'] as const;
export type Voice = (typeof VOICES)[number];
