import React from "react";
import {Composition} from "remotion";
import {Titanic} from "./Titanic";
import {FPS, HEIGHT, WIDTH} from "./config";
import {TOTAL_FRAMES} from "./timing";

export const Root: React.FC = () => (
  <Composition id="TitanicVideo" component={Titanic} durationInFrames={TOTAL_FRAMES}
    fps={FPS} width={WIDTH} height={HEIGHT} />
);
