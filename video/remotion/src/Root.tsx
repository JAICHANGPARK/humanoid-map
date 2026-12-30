import React from 'react';
import { Composition } from 'remotion';
import { HumanoidMapMotion } from './HumanoidMapMotion';
import { HumanoidMapCinema } from './cinema/HumanoidMapCinema';
import { HumanoidMapCleanwork } from './cleanwork/HumanoidMapCleanwork';
import { HumanoidMapCinemaV2 } from './cinema_v2/HumanoidMapCinemaV2';
import cinemaV2Timing from './data/cinema_v2_timing.json';
import timing from './data/timing.json';
import cinemaTiming from './data/cinema_timing.json';

export const RemotionRoot: React.FC = () => {
  const fps = 30;
  const durationInFrames = Math.ceil(timing.total_duration * fps);
  return (
    <>
      <Composition
        id="HumanoidMapMotion"
        component={HumanoidMapMotion}
        durationInFrames={durationInFrames}
        fps={fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="HumanoidMapCinema"
        component={HumanoidMapCinema}
        durationInFrames={cinemaTiming.durationInFrames}
        fps={fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="HumanoidMapCleanwork"
        component={HumanoidMapCleanwork}
        durationInFrames={1020}
        fps={fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="HumanoidMapCinemaV2"
        component={HumanoidMapCinemaV2}
        durationInFrames={cinemaV2Timing.durationInFrames}
        fps={fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
