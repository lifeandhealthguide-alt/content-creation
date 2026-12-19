// =====================================================================
//  EDIT THIS FILE to change the script, scene lengths, captions, colours
//  and audio. Everything else reads from here.
// =====================================================================
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const colors = {
  navy: "#0a1628",
  deep: "#050d1a",
  ocean: "#1d5f8a",
  sea: "#2a7fb0",
  cream: "#f1e7cf",
  gold: "#c9a24a",
  ice: "#cfe6f2",
  alert: "#b5483a",
};
export const fonts = {
  display: 'Georgia, "Times New Roman", serif',
  body: '"Segoe UI", system-ui, sans-serif',
};

// Captions sit this many pixels from the top of the 1080-pixel-high frame.
export const captionStyle = {top: 880, fontSize: 46, maxWidth: 1500, highlight: colors.gold};

export type SceneConfig = {
  id: string;
  part: string; // which of the 8 script parts
  durationSec: number; // all scene durations must add up to 60
  narration: string; // voice-over script AND caption text
  voiceFile?: string; // optional: public/ file for THIS scene's voice-over
  // Optional manual captions (override the automatic split of `narration`).
  captions?: {text: string; startSec: number; endSec: number}[];
};

// Eight scenes = the eight parts: Idea, Hook, Context, Curiosity, Value, Proof, Payoff, CTA.
export const SCENES: SceneConfig[] = [
  {id: "s1-idea", part: "1 Idea", durationSec: 5,
   narration: "How the Titanic really sank. Not one giant gash, but a chain of small failures."},
  {id: "s2-hook", part: "2 Hook", durationSec: 7,
   narration: "Everyone pictures one giant gash. The real damage was smaller, and far more deadly."},
  {id: "s3-context", part: "3 Context", durationSec: 8,
   narration: "April tenth, nineteen twelve. Titanic leaves Southampton for New York with about twenty-two hundred people aboard, the largest ship afloat."},
  {id: "s4-curiosity", part: "4 Curiosity", durationSec: 9,
   narration: "Ice warnings reached the bridge. At 11:40 p.m., a lookout spotted an iceberg. Less than a minute later, it struck. But what happened below the waterline?"},
  {id: "s5-value", part: "5 Value", durationSec: 11,
   narration: "The iceberg scraped along the starboard side. Sonar surveys found about six narrow openings, roughly twelve square feet in total. Five or six forward compartments flooded."},
  {id: "s6-proof", part: "6 Proof", durationSec: 8,
   narration: "Titanic could float with four compartments flooded. Five or six were breached. And the lifeboats? Room for about twelve hundred, for over twenty-two hundred people."},
  {id: "s7-payoff", part: "7 Payoff", durationSec: 7,
   narration: "At 2:20 a.m., she slipped under. About fifteen hundred people died. Roughly seven hundred ten were rescued by the Carpathia."},
  {id: "s8-cta", part: "8 CTA", durationSec: 5,
   narration: "Small failures, one catastrophe. Follow for more history stories."},
];

// On-screen graphic text (edit freely).
export const TEXT = {
  title: "How the Titanic Sank", subtitle: "The Real Story", kicker: "April 1912",
  hook1: "One giant gash?", hook2: "Not quite.", hook3: "About six narrow openings",
  mapTitle: "Southampton to New York", mapDate: "Departed April 10, 1912",
  mapNote: "Stylised map, not to scale",
  warning: "Ice warnings reach the bridge", clock: "11:40 p.m.", lookout: "Lookout spots an iceberg",
  question: "What happened below the waterline?",
  damage: "About 6 openings, roughly 12 sq ft", flooded: "compartments flooded", estimateNote: "Sources differ: five or six compartments",
  proofA: "Built to float with 4 flooded", proofB: "5 or 6 were breached",
  seats: "Lifeboat seats: about 1,200", aboard: "People aboard: about 2,200",
  lost: "about 1,500 lost", saved: "about 710 rescued", wreck: "Wreck found in 1985, about 3,800 m down",
  cta1: "Small failures.", cta2: "One catastrophe.", cta: "Follow for more history stories.",
};
export const TIMELINE = [
  {time: "11:40 p.m.", label: "Iceberg strike"},
  {time: "12:15 a.m.", label: "First distress call"},
  {time: "2:20 a.m.", label: "Titanic sinks"},
  {time: "about 4:00 a.m.", label: "Carpathia arrives"},
];

// ---------------------------- AUDIO ----------------------------------
// Voice-over is OFF by default: the video works fully without it (captions are
// driven by the script above). To use a voice-over, put your recording at
// public/audio/voiceover.mp3 and set enabled: true. Volumes are 0 to 1.
export const audio = {
  voiceover: {enabled: false, file: "audio/voiceover.mp3", volume: 1},
  music: {enabled: true, file: "audio/music.wav", volume: 0.22},
  sfx: {
    enabled: true, volume: 0.7,
    cues: [
      {file: "audio/sfx-whoosh.wav", atSec: 4.8, lengthSec: 1.2, gain: 0.5},
      {file: "audio/sfx-whoosh.wav", atSec: 11.8, lengthSec: 1.2, gain: 0.5},
      {file: "audio/sfx-ping.wav", atSec: 14.0, lengthSec: 2.0, gain: 0.5},
      {file: "audio/sfx-whoosh.wav", atSec: 19.8, lengthSec: 1.2, gain: 0.5},
      {file: "audio/sfx-thud.wav", atSec: 26.2, lengthSec: 1.6, gain: 1},
      {file: "audio/sfx-whoosh.wav", atSec: 28.8, lengthSec: 1.2, gain: 0.5},
      {file: "audio/sfx-water.wav", atSec: 30.0, lengthSec: 9, gain: 0.6},
      {file: "audio/sfx-whoosh.wav", atSec: 39.8, lengthSec: 1.2, gain: 0.5},
      {file: "audio/sfx-whoosh.wav", atSec: 47.8, lengthSec: 1.2, gain: 0.5},
      {file: "audio/sfx-bell.wav", atSec: 51.5, lengthSec: 3, gain: 0.7},
      {file: "audio/sfx-whoosh.wav", atSec: 54.8, lengthSec: 1.2, gain: 0.5},
    ],
  },
};
