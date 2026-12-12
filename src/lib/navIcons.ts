import {
  Anvil, Axe, BookOpen, Castle, Compass, Crosshair, Crown, CircleHelp, Factory, Fish, Flag, Flame, Gamepad2, GitBranch,
  Hammer, Hourglass, House, Landmark, Layers, Lightbulb, Lock, Map as MapIcon, Mountain, Package, Paperclip, Ship,
  Skull, Sparkles, Sun, Swords, Sword, Target, Tent, TreePine, Users, Wand, Waves, Workflow, Wrench, Zap,
} from '@lucide/astro';

/** Icon for the fallback case (an unknown group or page id). */
export const FALLBACK_ICON = BookOpen;

/** Sidebar group name -> icon. */
const GROUP_ICONS: Record<string, any> = {
  'Prologue': Sparkles,
  'Controls & Gameplay': Gamepad2,
  'Dark Story': BookOpen,
  'Walkthrough': MapIcon,
  'Rebuilding the Villages': Hammer,
  'All Things Weapons': Swords,
  'Bestiary': Skull,
  'Boss Strategies': Crown,
  'Item List': Package,
  'Miscellaneous': Lightbulb,
  'Outro': Flag,
};

/** Page id -> icon. */
const PAGE_ICONS: Record<string, any> = {
  welcome: Sparkles,
  controls: Gamepad2,
  concepts: Layers,
  exploration: Compass,
  battle: Swords,
  fishing: Fish,
  story: BookOpen,
  characters: Users,
  ch1: Mountain,
  ch2: TreePine,
  ch3: Ship,
  ch4: Sun,
  ch5: Waves,
  ch6: Castle,
  demon: Flame,
  norune1: House,
  norune2: House,
  matataki1: Tent,
  matataki2: Tent,
  queens1: Landmark,
  queens2: Landmark,
  muska: Sun,
  moonfac1: Factory,
  moonfac2: Factory,
  gallery: Hourglass,
  wintro: Anvil,
  wtoan: Sword,
  wxiao: Target,
  wgoro: Hammer,
  wruby: Wand,
  wungaga: Axe,
  wosmond: Crosshair,
  wevo: GitBranch,
  wflow1: Workflow,
  wflow2: Workflow,
  wabil: Zap,
  wsecret: Lock,
  wattach: Paperclip,
  whints: Wrench,
  bestiary1: Skull,
  bestiary2: Skull,
  bestiary3: Skull,
  bosses: Crown,
  items: Package,
  tips1: Lightbulb,
  tips2: Lightbulb,
  faq: CircleHelp,
  outro: Flag,
};

export const navGroupIcon = (group: string) => GROUP_ICONS[group] ?? FALLBACK_ICON;
export const navPageIcon = (id: string, group?: string) =>
  PAGE_ICONS[id] ?? (group ? navGroupIcon(group) : FALLBACK_ICON);
