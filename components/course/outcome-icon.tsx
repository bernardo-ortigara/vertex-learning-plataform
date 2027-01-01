import {
  Cloud,
  Code,
  Database,
  Gauge,
  Layers,
  Puzzle,
  Rocket,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { Icon } from "../ui/icon";

/** Keys match the icon list in studio/schemaTypes/objects/learning-outcome.ts. */
const icons = {
  cloud: Cloud,
  code: Code,
  database: Database,
  gauge: Gauge,
  layers: Layers,
  puzzle: Puzzle,
  rocket: Rocket,
  shield: Shield,
  sparkles: Sparkles,
  terminal: Terminal,
  workflow: Workflow,
};

export function OutcomeIcon({ name }: { name: keyof typeof icons }) {
  return <Icon icon={icons[name]} size={24} />;
}
