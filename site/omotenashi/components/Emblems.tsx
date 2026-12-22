import { Match, Switch } from "solid-js";
import type { EmblemKind } from "../data/contacts";

export function Emblem(p: { kind: EmblemKind }) {
  return (
    <svg class="om-emblem" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <Switch>
        <Match when={p.kind === "grid"}>
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            stroke="var(--op-edge)"
            stroke-width="1.2"
          />
          <line
            x1="24"
            y1="6"
            x2="24"
            y2="58"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <line
            x1="6"
            y1="38"
            x2="58"
            y2="38"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <rect
            x="30"
            y="14"
            width="20"
            height="16"
            fill="var(--op-well)"
            stroke="var(--op-ink)"
            stroke-width="1.2"
          />
          <circle cx="15" cy="48" r="4.5" fill="var(--op-orange)" />
        </Match>
        <Match when={p.kind === "arch"}>
          <rect
            x="8"
            y="8"
            width="48"
            height="48"
            stroke="var(--op-edge)"
            stroke-width="1.2"
          />
          <path
            d="M18 56V32a14 14 0 0 1 28 0v24"
            stroke="var(--op-ink)"
            stroke-width="1.4"
          />
          <line
            x1="32"
            y1="18"
            x2="32"
            y2="56"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <circle cx="32" cy="31" r="4" fill="var(--op-blue)" />
        </Match>
        <Match when={p.kind === "compass"}>
          <circle
            cx="32"
            cy="32"
            r="24"
            stroke="var(--op-edge)"
            stroke-width="1.2"
          />
          <line
            x1="32"
            y1="4"
            x2="32"
            y2="60"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <line
            x1="4"
            y1="32"
            x2="60"
            y2="32"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <polygon
            points="32,14 40,32 32,50 24,32"
            stroke="var(--op-ink)"
            stroke-width="1.3"
            fill="var(--op-well)"
          />
          <circle cx="32" cy="32" r="3" fill="var(--op-orange)" />
        </Match>
        <Match when={p.kind === "wave"}>
          <rect
            x="6"
            y="10"
            width="52"
            height="44"
            stroke="var(--op-edge)"
            stroke-width="1.2"
          />
          <path
            d="M10 24c6-6 12-6 18 0s12 6 18 0 8-4 8-4"
            stroke="var(--op-ink)"
            stroke-width="1.4"
          />
          <path
            d="M10 34c6-6 12-6 18 0s12 6 18 0 8-4 8-4"
            stroke="var(--op-green)"
            stroke-width="1.4"
          />
          <path
            d="M10 44c6-6 12-6 18 0s12 6 18 0 8-4 8-4"
            stroke="var(--op-muted)"
            stroke-width="1.1"
          />
        </Match>
        <Match when={p.kind === "fold"}>
          <polygon
            points="10,10 54,10 54,54 10,54"
            stroke="var(--op-edge)"
            stroke-width="1.2"
          />
          <line
            x1="10"
            y1="10"
            x2="54"
            y2="54"
            stroke="var(--op-ink)"
            stroke-width="1.3"
          />
          <polyline
            points="32,10 54,10 54,32"
            stroke="var(--op-lilac)"
            stroke-width="2"
          />
          <rect
            x="16"
            y="34"
            width="12"
            height="12"
            fill="var(--op-yellow)"
            stroke="var(--op-ink)"
            stroke-width="1"
          />
        </Match>
        <Match when={p.kind === "seal"}>
          <rect
            x="8"
            y="8"
            width="48"
            height="48"
            stroke="var(--op-ink)"
            stroke-width="1.4"
          />
          <rect
            x="14"
            y="14"
            width="36"
            height="36"
            stroke="var(--op-edge)"
            stroke-width="1"
          />
          <line
            x1="32"
            y1="14"
            x2="32"
            y2="50"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <circle cx="23" cy="32" r="4" fill="var(--op-orange)" />
          <rect
            x="37"
            y="24"
            width="8"
            height="16"
            fill="var(--op-well)"
            stroke="var(--op-ink)"
            stroke-width="1.1"
          />
        </Match>
        <Match when={p.kind === "orbit"}>
          <circle
            cx="32"
            cy="32"
            r="23"
            stroke="var(--op-edge)"
            stroke-width="1.2"
          />
          <circle
            cx="32"
            cy="32"
            r="13"
            stroke="var(--op-ink)"
            stroke-width="1.2"
            stroke-dasharray="3 3"
          />
          <circle cx="32" cy="32" r="4.5" fill="var(--op-blue)" />
          <circle cx="51" cy="20" r="3" fill="var(--op-orange)" />
        </Match>
        <Match when={p.kind === "lattice"}>
          <rect
            x="8"
            y="8"
            width="48"
            height="48"
            stroke="var(--op-edge)"
            stroke-width="1.2"
          />
          <line
            x1="8"
            y1="24"
            x2="56"
            y2="24"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <line
            x1="8"
            y1="40"
            x2="56"
            y2="40"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <line
            x1="24"
            y1="8"
            x2="24"
            y2="56"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <line
            x1="40"
            y1="8"
            x2="40"
            y2="56"
            stroke="var(--op-rule)"
            stroke-width="1"
          />
          <rect
            x="24"
            y="24"
            width="16"
            height="16"
            fill="var(--op-well)"
            stroke="var(--op-ink)"
            stroke-width="1.2"
          />
          <circle cx="48" cy="16" r="3" fill="var(--op-green)" />
        </Match>
      </Switch>
    </svg>
  );
}
