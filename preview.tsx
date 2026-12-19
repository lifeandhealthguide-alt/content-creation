// Browser preview only (no rendering, no audio files). Used to check the video in a web page.
import React from "react";
import {createRoot} from "react-dom/client";
import {Player} from "@remotion/player";
import {Titanic} from "./Titanic";
import {audio, FPS, HEIGHT, WIDTH} from "./config";
import {TOTAL_FRAMES} from "./timing";

audio.music.enabled = false; audio.sfx.enabled = false; audio.voiceover.enabled = false;
createRoot(document.getElementById("root")!).render(
  <Player component={Titanic} durationInFrames={TOTAL_FRAMES} fps={FPS} compositionWidth={WIDTH} compositionHeight={HEIGHT}
    controls loop style={{width: "100%", height: "100%", borderRadius: 14, overflow: "hidden"}} />
);
