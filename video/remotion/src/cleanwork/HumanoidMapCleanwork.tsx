import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Beat01 } from './Beat01';
import { Beat02 } from './Beat02';
import { Beat03 } from './Beat03';
import { Beat04 } from './Beat04';
import { Beat05 } from './Beat05';
import { Beat06 } from './Beat06';
import { Beat07 } from './Beat07';

export const HumanoidMapCleanwork: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#f3f6fa' }}>
      <Audio src={staticFile('audio/cleanwork_master.wav')} />

      {/* 0.0s - 4.0s: Airy dot-matrix intro */}
      <Sequence from={0} durationInFrames={120} name="Beat 01 - Intro">
        <Beat01 />
      </Sequence>

      {/* 4.0s - 9.8s: Figma bounding box + blue italic serif morph */}
      <Sequence from={120} durationInFrames={174} name="Beat 02 - Bounding Box">
        <Beat02 />
      </Sequence>

      {/* 9.8s - 15.2s: 50/50 split-screen + frosted Atlas Layers card */}
      <Sequence from={294} durationInFrames={162} name="Beat 03 - Split Card">
        <Beat03 />
      </Sequence>

      {/* 15.2s - 18.8s: Minimalist whitespace focal dot beat */}
      <Sequence from={456} durationInFrames={108} name="Beat 04 - Minimal Dot">
        <Beat04 />
      </Sequence>

      {/* 18.8s - 24.4s: 2.5D studio cutout overlapping oversized typography */}
      <Sequence from={564} durationInFrames={168} name="Beat 05 - 2.5D Cutout">
        <Beat05 />
      </Sequence>

      {/* 24.4s - 31.8s: 12-node radial hub-and-spoke ecosystem bloom */}
      <Sequence from={732} durationInFrames={222} name="Beat 06 - Radial Hub">
        <Beat06 />
      </Sequence>

      {/* 31.8s - 34.0s: Whisper-clean outro */}
      <Sequence from={954} durationInFrames={66} name="Beat 07 - Outro">
        <Beat07 />
      </Sequence>
    </AbsoluteFill>
  );
};
