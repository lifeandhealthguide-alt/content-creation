import React from "react";
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from "remotion";
import {Captions} from "./components/Captions";
import {audio, FPS, SCENES} from "./config";
import {S1Idea} from "./scenes/S1Idea";
import {S2Hook} from "./scenes/S2Hook";
import {S3Context} from "./scenes/S3Context";
import {S4Curiosity} from "./scenes/S4Curiosity";
import {S5Value} from "./scenes/S5Value";
import {S6Proof} from "./scenes/S6Proof";
import {S7Payoff} from "./scenes/S7Payoff";
import {S8Cta} from "./scenes/S8Cta";
import {sceneFrames, sceneStarts, TOTAL_FRAMES} from "./timing";

const COMPONENTS = [S1Idea, S2Hook, S3Context, S4Curiosity, S5Value, S6Proof, S7Payoff, S8Cta];

export const Titanic: React.FC = () => {
  const perScene = SCENES.some((s) => s.voiceFile);
  return (
    <AbsoluteFill style={{background: "#050d1a"}}>
      {SCENES.map((s, i) => {
        const Scene = COMPONENTS[i];
        return (
          <Sequence key={s.id} from={sceneStarts[i]} durationInFrames={sceneFrames[i]}>
            <Scene frames={sceneFrames[i]} />
          </Sequence>
        );
      })}
      <Captions />
      {audio.music.enabled && (
        <Audio src={staticFile(audio.music.file)}
          volume={(f) => interpolate(f, [0, 45, TOTAL_FRAMES - 60, TOTAL_FRAMES], [0, audio.music.volume, audio.music.volume, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})} />
      )}
      {audio.voiceover.enabled && !perScene && <Audio src={staticFile(audio.voiceover.file)} volume={audio.voiceover.volume} />}
      {audio.voiceover.enabled && perScene && SCENES.map((s, i) => s.voiceFile ? (
        <Sequence key={s.id} from={sceneStarts[i]} durationInFrames={sceneFrames[i]}>
          <Audio src={staticFile(s.voiceFile)} volume={audio.voiceover.volume} />
        </Sequence>) : null)}
      {audio.sfx.enabled && audio.sfx.cues.map((c, i) => (
        <Sequence key={i} from={Math.round(c.atSec * FPS)} durationInFrames={Math.round(c.lengthSec * FPS)}>
          <Audio src={staticFile(c.file)} volume={audio.sfx.volume * c.gain} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
