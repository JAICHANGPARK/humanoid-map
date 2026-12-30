import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import timingJson from './data/timing.json';
import type { TimingData } from './theme';
import { KineticOverlay } from './components/KineticOverlay';
import { FilmGrain } from './components/FilmGrain';
import { Scene01 } from './scenes/Scene01';
import { Scene02 } from './scenes/Scene02';
import { Scene03 } from './scenes/Scene03';
import { Scene04 } from './scenes/Scene04';
import { Scene05 } from './scenes/Scene05';
import { Scene06 } from './scenes/Scene06';
import { Scene07 } from './scenes/Scene07';
import { Scene08 } from './scenes/Scene08';

const timing = timingJson as TimingData;

const SCENE_COMPONENTS: Record<string, React.FC<{ durationInFrames: number }>> = {
  scene_01: Scene01,
  scene_02: Scene02,
  scene_03: Scene03,
  scene_04: Scene04,
  scene_05: Scene05,
  scene_06: Scene06,
  scene_07: Scene07,
  scene_08: Scene08,
};

export const HumanoidMapMotion: React.FC = () => {
  const { fps } = useVideoConfig();
  const overlap = 12; // 0.4s smooth transition overlap

  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16' }}>
      <Audio src={staticFile('audio/motion_master_mix.wav')} />

      {timing.scenes.map((sc, idx) => {
        const Comp = SCENE_COMPONENTS[sc.id];
        if (!Comp) return null;
        const startFrame = Math.round(sc.start * fps);
        const endFrame = Math.round(sc.end * fps);
        const durFrames = Math.max(1, endFrame - startFrame);
        const extraTail = idx < timing.scenes.length - 1 ? overlap : 0;
        return (
          <Sequence
            key={sc.id}
            from={startFrame}
            durationInFrames={durFrames + extraTail}
            name={sc.title}
          >
            <Comp durationInFrames={durFrames} />
          </Sequence>
        );
      })}

      <FilmGrain />
      <KineticOverlay timing={timing} />
    </AbsoluteFill>
  );
};
