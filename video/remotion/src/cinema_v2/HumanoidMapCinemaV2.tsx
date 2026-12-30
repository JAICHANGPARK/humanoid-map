import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import cinemaV2Timing from '../data/cinema_v2_timing.json';
import { FilmGrain } from '../components/FilmGrain';
import { CinemaCaptions } from '../cinema/CinemaCaptions';
import { V2Shot01 } from './V2Shot01';
import { V2Shot02 } from './V2Shot02';
import { V2Shot03 } from './V2Shot03';
import { V2Shot04 } from './V2Shot04';
import { V2Shot05 } from './V2Shot05';
import { V2Shot06 } from './V2Shot06';
import { V2Shot07 } from './V2Shot07';
import { V2Shot08 } from './V2Shot08';

export const HumanoidMapCinemaV2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#03050a' }}>
      <Audio src={staticFile('audio/cinema_v2_master.wav')} />

      {/* 0.0s - 4.4s: Kinetic cold open & aperture match-cut */}
      <Sequence from={0} durationInFrames={132} name="V2 Shot 01 - Cold Open"><V2Shot01 /></Sequence>

      {/* 4.4s - 10.2s: Pure deep-space 3D Earth (92 nations, 1,413 live nodes) */}
      <Sequence from={132} durationInFrames={174} name="V2 Shot 02 - 3D Planet"><V2Shot02 /></Sequence>

      {/* 10.2s - 15.6s: 3D aerial drone flyover (152 humanoids, 92 companies, 91 suppliers) */}
      <Sequence from={306} durationInFrames={162} name="V2 Shot 03 - Hex Flyover"><V2Shot03 /></Sequence>

      {/* 15.6s - 21.4s: Stark Swiss white 2026 VLA shockwave */}
      <Sequence from={468} durationInFrames={174} name="V2 Shot 04 - VLA Shockwave"><V2Shot04 /></Sequence>

      {/* 21.4s - 26.8s: Industrial humanoid spotlight & laser scan */}
      <Sequence from={642} durationInFrames={162} name="V2 Shot 05 - Hardware Scan"><V2Shot05 /></Sequence>

      {/* 26.8s - 32.8s: 3-beat NEW features montage (History 1973-2026, OSS Graph 305/252, Stocks 85) */}
      <Sequence from={804} durationInFrames={180} name="V2 Shot 06 - New Features"><V2Shot06 /></Sequence>

      {/* 32.8s - 38.4s: Interactive Roadmap/OKF + 30-Language RTL Docs mirror-flip */}
      <Sequence from={984} durationInFrames={168} name="V2 Shot 07 - Roadmap & 30 Lang"><V2Shot07 /></Sequence>

      {/* 38.4s - 44.0s: Minimalist laser finale */}
      <Sequence from={1152} durationInFrames={168} name="V2 Shot 08 - Finale"><V2Shot08 /></Sequence>

      <FilmGrain />
      <CinemaCaptions captions={cinemaV2Timing.captions} />
    </AbsoluteFill>
  );
};
