import {FPS, SCENES} from "./config";

export const sceneFrames = SCENES.map((s) => Math.round(s.durationSec * FPS));
export const sceneStarts = sceneFrames.map((_, i) => sceneFrames.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL_FRAMES = sceneFrames.reduce((a, b) => a + b, 0);

export type Word = {w: string; start: number; end: number};
export type Chunk = {words: Word[]; start: number; end: number};

const LEAD = 0.35, TAIL = 0.3, MAX_WORDS = 5;

const weights = (words: string[]) =>
  words.map((w) => Math.max(3, w.length) + (/[.?!]$/.test(w) ? 8 : /[,;:]$/.test(w) ? 4 : 0));

function timeWords(words: string[], from: number, to: number): Word[] {
  const wt = weights(words), total = wt.reduce((a, b) => a + b, 0);
  let acc = 0;
  return words.map((w, i) => {
    const start = from + (acc / total) * (to - from);
    acc += wt[i];
    return {w, start, end: from + (acc / total) * (to - from)};
  });
}

function groupChunks(words: Word[]): Chunk[] {
  const out: Chunk[] = []; let cur: Word[] = [];
  const flush = () => { if (cur.length) { out.push({words: cur, start: cur[0].start, end: cur[cur.length - 1].end}); cur = []; } };
  words.forEach((wd) => {
    cur.push(wd);
    if (cur.length >= MAX_WORDS || (cur.length >= 2 && /[.?!,;:]$/.test(wd.w))) flush();
  });
  flush();
  return out;
}

// All caption chunks for the whole video, timed in seconds.
export function buildChunks(): Chunk[] {
  const all: Chunk[] = [];
  SCENES.forEach((s, i) => {
    const t0 = sceneStarts[i] / FPS;
    if (s.captions && s.captions.length) {
      s.captions.forEach((c) => {
        const ws = timeWords(c.text.split(/\s+/).filter(Boolean), t0 + c.startSec, t0 + c.endSec);
        all.push({words: ws, start: ws[0].start, end: ws[ws.length - 1].end});
      });
    } else {
      const ws = timeWords(s.narration.split(/\s+/).filter(Boolean), t0 + LEAD, t0 + s.durationSec - TAIL);
      all.push(...groupChunks(ws));
    }
  });
  return all;
}
