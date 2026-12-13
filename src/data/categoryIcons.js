import {
  Briefcase,
  Cpu,
  Layout,
  Server,
  Code2,
  Coffee,
  Compass,
  BarChart3,
  Target,
  Landmark,
  Megaphone,
  HeartPulse,
} from 'lucide-react';

export const CATEGORY_ICONS = {
  hr: Briefcase,
  technical: Cpu,
  frontend: Layout,
  backend: Server,
  python: Code2,
  java: Coffee,
  general: Compass,
  datascience: BarChart3,
  product: Target,
  finance: Landmark,
  marketing: Megaphone,
  healthcare: HeartPulse,
};

export function getCategoryIcon(categoryId) {
  return CATEGORY_ICONS[categoryId] || Compass;
}
