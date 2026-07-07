import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
import { TitleCard } from "./TitleCard";
import { Scene1_Install } from "./Scene1_Install";
import { Scene2_Scaffold } from "./Scene2_Scaffold";
import { Scene3_AddModules } from "./Scene3_AddModules";
import { Scene4_OpenVSCode } from "./Scene4_OpenVSCode";
import { Scene5_WriteModel } from "./Scene5_WriteModel";
import { Scene6_WriteBlueprint } from "./Scene6_WriteBlueprint";
import { Scene7_WriteService } from "./Scene7_WriteService";
import { Scene8_WriteController } from "./Scene8_WriteController";
import { Scene9_Migrations } from "./Scene9_Migrations";
import { Scene10_RunServer } from "./Scene10_RunServer";
import { Scene11_APIDemo } from "./Scene11_APIDemo";
import { ClosingCard } from "./ClosingCard";

// TIMING CONSTANTS (at 60fps)
const FPS = 60;
const SCENE_0_DUR = 3 * FPS;    // 180 frames
const SCENE_1_DUR = 7 * FPS;    // 420 frames
const SCENE_2_DUR = 8 * FPS;    // 480 frames
const SCENE_3_DUR = 8 * FPS;    // 480 frames
const SCENE_4_DUR = 5 * FPS;    // 300 frames
const SCENE_5_DUR = 7 * FPS;    // 420 frames
const SCENE_6_DUR = 7 * FPS;    // 420 frames
const SCENE_7_DUR = 8 * FPS;    // 480 frames
const SCENE_8_DUR = 9 * FPS;    // 540 frames
const SCENE_9_DUR = 7 * FPS;    // 420 frames
const SCENE_10_DUR = 7 * FPS;   // 420 frames
const SCENE_11_DUR = 11 * FPS;  // 660 frames
const SCENE_12_DUR = 3 * FPS;    // 180 frames

// Cumulative starts
const SCENE_0_START = 0;
const SCENE_1_START = SCENE_0_START + SCENE_0_DUR;
const SCENE_2_START = SCENE_1_START + SCENE_1_DUR;
const SCENE_3_START = SCENE_2_START + SCENE_2_DUR;
const SCENE_4_START = SCENE_3_START + SCENE_3_DUR;
const SCENE_5_START = SCENE_4_START + SCENE_4_DUR;
const SCENE_6_START = SCENE_5_START + SCENE_5_DUR;
const SCENE_7_START = SCENE_6_START + SCENE_6_DUR;
const SCENE_8_START = SCENE_7_START + SCENE_7_DUR;
const SCENE_9_START = SCENE_8_START + SCENE_8_DUR;
const SCENE_10_START = SCENE_9_START + SCENE_9_DUR;
const SCENE_11_START = SCENE_10_START + SCENE_10_DUR;
const SCENE_12_START = SCENE_11_START + SCENE_11_DUR;

export const Main: React.FC = () => {
  // Use synthesized local audio file
  const musicSrc = staticFile("music.wav");

  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* 🎵 Background Music Track (plays throughout the video) */}
      <Audio
        src={musicSrc}
        volume={0.15}
        startFrom={0}
        endAt={SCENE_12_START + SCENE_12_DUR}
      />

      {/* SCENE 0: Cold Open */}
      <Sequence from={SCENE_0_START} durationInFrames={SCENE_0_DUR}>
        <TitleCard />
      </Sequence>

      {/* SCENE 1: Installation */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1_Install />
      </Sequence>

      {/* SCENE 2: Scaffold Workspace */}
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2_Scaffold />
      </Sequence>

      {/* SCENE 3: Add Modules */}
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3_AddModules />
      </Sequence>

      {/* SCENE 4: Open VS Code & Orient */}
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4_OpenVSCode />
      </Sequence>

      {/* SCENE 5: Write the Model */}
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5_WriteModel />
      </Sequence>

      {/* SCENE 6: Write the Blueprint */}
      <Sequence from={SCENE_6_START} durationInFrames={SCENE_6_DUR}>
        <Scene6_WriteBlueprint />
      </Sequence>

      {/* SCENE 7: Write the Service */}
      <Sequence from={SCENE_7_START} durationInFrames={SCENE_7_DUR}>
        <Scene7_WriteService />
      </Sequence>

      {/* SCENE 8: Write the Controller */}
      <Sequence from={SCENE_8_START} durationInFrames={SCENE_8_DUR}>
        <Scene8_WriteController />
      </Sequence>

      {/* SCENE 9: Database Migrations */}
      <Sequence from={SCENE_9_START} durationInFrames={SCENE_9_DUR}>
        <Scene9_Migrations />
      </Sequence>

      {/* SCENE 10: Start the Server */}
      <Sequence from={SCENE_10_START} durationInFrames={SCENE_10_DUR}>
        <Scene10_RunServer />
      </Sequence>

      {/* SCENE 11: API Demonstration */}
      <Sequence from={SCENE_11_START} durationInFrames={SCENE_11_DUR}>
        <Scene11_APIDemo />
      </Sequence>

      {/* SCENE 12: Closing Card */}
      <Sequence from={SCENE_12_START} durationInFrames={SCENE_12_DUR}>
        <ClosingCard />
      </Sequence>
    </AbsoluteFill>
  );
};
