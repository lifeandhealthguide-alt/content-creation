import {Easing, interpolate} from "remotion";
const clampBoth = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
export const range = (f: number, a: number, b: number, from = 0, to = 1,
  ease: (t: number) => number = Easing.out(Easing.cubic)) =>
  interpolate(f, [a, b], [from, to], {...clampBoth, easing: ease});
export const sec = (s: number) => Math.round(s * 30);
