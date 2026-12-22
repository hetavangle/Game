import React from "react";
import { ArenaSurface } from "./ui/ArenaSurface.jsx";
import { FightHud } from "./ui/FightHud.jsx";
import { DeviceControls } from "./ui/DeviceControls.jsx";
import { OpeningScreens } from "./ui/OpeningScreens.jsx";
import { OnlineLobby } from "./ui/OnlineLobby.jsx";
import { CharacterSelect } from "./ui/CharacterSelect.jsx";
import { ChapterSelect } from "./ui/ChapterSelect.jsx";
import { ConnectionStatus } from "./ui/ConnectionStatus.jsx";
import { PauseAndResults } from "./ui/PauseAndResults.jsx";
import { LegalNotice } from "./ui/LegalNotice.jsx";

// The engine binds to this markup after React mounts it. Keep its IDs and
// data attributes stable until the corresponding engine binding is migrated.
export function GameShell() {
  return (
    <>
      <ArenaSurface />
      <FightHud />
      <DeviceControls />
      <OpeningScreens />
      <OnlineLobby />
      <CharacterSelect />
      <ConnectionStatus />
      <PauseAndResults />
      <ChapterSelect />
      <LegalNotice />
    </>
  );
}
