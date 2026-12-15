import {
  Activity,
  Bone,
  Brain,
  ClipboardCheck,
  Dumbbell,
  Footprints,
  Hand,
  HeartPulse,
  Move,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

const ICON_MAP = {
  Activity,
  Bone,
  Brain,
  ClipboardCheck,
  Dumbbell,
  Footprints,
  Hand,
  HeartPulse,
  Move,
  ShieldCheck,
  Sparkles,
  Stethoscope,
};

export function DynamicIcon({ name, size = 24, strokeWidth = 1.9, ...props }) {
  const IconComponent = ICON_MAP[name] || Activity;
  return <IconComponent size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}
