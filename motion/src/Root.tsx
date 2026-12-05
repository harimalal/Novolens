import React from "react";
import { Composition } from "remotion";
import { HERO_DUR, HeroAgenda } from "./widgets/HeroAgenda";
import { Cadrage, STEP_DUR } from "./widgets/Cadrage";
import { Construction } from "./widgets/Construction";
import { Prospection } from "./widgets/Prospection";
import { Revue } from "./widgets/Revue";

const base = { fps: 30, width: 1200, height: 900 } as const;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="hero-agenda" component={HeroAgenda} durationInFrames={HERO_DUR} {...base} />
    <Composition id="etape-1-cadrage" component={Cadrage} durationInFrames={STEP_DUR} {...base} />
    <Composition id="etape-2-construction" component={Construction} durationInFrames={STEP_DUR} {...base} />
    <Composition id="etape-3-prospection" component={Prospection} durationInFrames={STEP_DUR} {...base} />
    <Composition id="etape-4-revue" component={Revue} durationInFrames={STEP_DUR} {...base} />
  </>
);
