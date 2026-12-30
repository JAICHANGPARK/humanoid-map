import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import cinemaTiming from '../data/cinema_timing.json';
import { FilmGrain } from '../components/FilmGrain';
import { CinemaCaptions } from './CinemaCaptions';
import { Shot01 } from './Shot01';
import { Shot02 } from './Shot02';
import { Shot03 } from './Shot03';
import { Shot04 } from './Shot04';
import { Shot05 } from './Shot05';
import { Shot06 } from './Shot06';
import { Shot07 } from './Shot07';

export const HumanoidMapCinema: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#03050a' }}>
      <Audio src={staticFile('audio/cinema_master_mix.wav')} />

      {/* 0.0s - 4.5s: Kinetic cold open & aperture match-cut */}
      <Sequence from={0} durationInFrames={135} name="Shot 01 - Cold Open">
        <Shot01 />
      </Sequence>

      {/* 4.5s - 10.5s: Pure deep-space rotating 3D Earth (zero UI chrome) */}
      <Sequence from={135} durationInFrames={180} name="Shot 02 - 3D Planet">
        <Shot02 />
      </Sequence>

      {/* 10.5s - 15.8s: 3D aerial drone flyover over 4X hex map (zero UI chrome) */}
      <Sequence from={315} durationInFrames={159} name="Shot 03 - Hex Flyover">
        <Shot03 />
      </Sequence>

      {/* 15.8s - 21.8s: Stark Swiss white full-bleed 2026 VLA shockwave */}
      <Sequence from={474} durationInFrames={180} name="Shot 04 - VLA Shockwave">
        <Shot04 />
      </Sequence>

      {/* 21.8s - 26.8s: Inverted neon CAD X-ray cutaway macro scan */}
      <Sequence from={654} durationInFrames={150} name="Shot 05 - CAD X-Ray">
        <Shot05 />
      </Sequence>

      {/* 26.8s - 33.2s: Rapid-fire 4-beat whip-pan montage + RTL mirror flip */}
      <Sequence from={804} durationInFrames={192} name="Shot 06 - Rapid Montage">
        <Shot06 />
      </Sequence>

      {/* 33.2s - 39.0s: Minimalist laser-beam monumental finale */}
      <Sequence from={996} durationInFrames={174} name="Shot 07 - Finale">
        <Shot07 />
      </Sequence>

      <FilmGrain />
      <CinemaCaptions captions={cinemaTiming.captions} />
    </AbsoluteFill>
  );
};
