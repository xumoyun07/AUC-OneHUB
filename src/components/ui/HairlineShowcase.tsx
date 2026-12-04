"use client";

import React from "react";
import {
  Branches,
  Cabinet,
  Dish,
  Exploded,
  Format,
  Hub,
  Lockers,
  Plot,
  Query,
  Rebuild,
  Relay,
  Riffle,
  Settle,
  Stack,
  Terrain,
  Terminal,
  Vault,
  type HairlineProps,
} from "@lucasmarkes/hairline/react";
import { cn } from "@/src/lib/utils";

export type HairlineFigureKey =
  | "vault"
  | "branches"
  | "cabinet"
  | "hub"
  | "query"
  | "plot"
  | "settle"
  | "riffle"
  | "dish"
  | "stack"
  | "relay"
  | "terrain"
  | "exploded"
  | "terminal"
  | "lockers"
  | "rebuild"
  | "format";

const FIGURE_MAP: Record<HairlineFigureKey, React.ComponentType<HairlineProps>> = {
  vault: Vault,
  branches: Branches,
  cabinet: Cabinet,
  hub: Hub,
  query: Query,
  plot: Plot,
  settle: Settle,
  riffle: Riffle,
  dish: Dish,
  stack: Stack,
  relay: Relay,
  terrain: Terrain,
  exploded: Exploded,
  terminal: Terminal,
  lockers: Lockers,
  rebuild: Rebuild,
  format: Format,
};

export const SCHOOL_FIGURE_MAP: Record<string, HairlineFigureKey> = {
  "school-of-visual-communication": "exploded",
  "school-of-business-management-technology-accounting": "plot",
  "school-of-information-technology": "terminal",
  "school-of-built-environment": "terrain",
  "school-of-healthcare": "settle",
  "school-of-hospitality-tourism-management": "riffle",
  "school-of-education-language-general-studies": "branches",
  "school-of-engineering": "dish",
};

export const SDG_FIGURE_MAP: Record<string, HairlineFigureKey> = {
  "goal-1-no-poverty": "vault",
  "goal-4-quality-education": "branches",
  "goal-5-gender-equality": "settle",
  "goal-17-partnerships-for-the-goals": "hub",
};

const SURFACE_CLASS: Record<"card" | "alt" | "page", string> = {
  card: "alfa-hl-card",
  alt: "alfa-hl-alt",
  page: "alfa-hl-page",
};

interface HairlineFigureProps {
  figure: HairlineFigureKey;
  label: string;
  surface?: "card" | "alt" | "page";
  intensity?: number;
  play?: boolean;
  className?: string;
}

/**
 * Seamless borderless isometric figure adapted directly to existing ALFA surfaces
 * (#FFFFFF cards, #F7F3F2 alt sections, #FCFAFA page canvas).
 */
export function HairlineFigure({
  figure,
  label,
  surface = "card",
  intensity = 0.65,
  play = false,
  className,
}: HairlineFigureProps) {
  const Component = FIGURE_MAP[figure];

  return (
    <div data-alfa-hairline="" className={cn("select-none", SURFACE_CLASS[surface], className)}>
      <Component
        theme="light"
        intensity={intensity}
        play={play}
        label={label}
        className="w-full"
      />
    </div>
  );
}
