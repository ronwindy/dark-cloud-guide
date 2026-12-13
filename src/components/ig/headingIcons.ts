/* Line icons for the section headings (Section.astro), one per subject. Where a heading is also in a
   page's "On this page" list (Toc.astro), use the same picture there. */
import {
  Amphora, Backpack, BookOpen, Castle, CircleExclamationPoint, Clock, Crown, Droplet, Fish, Gamepad2,
  Gift, Globe, Hammer, Heart, Hourglass, KeyRound, Lightbulb, Map as MapIcon, Megaphone, MessageCircle,
  Orbit, PawPrint, Skull, Swords, Users, Waves, Wheat, Zap,
} from '@lucide/astro';
import ChestIcon from './ChestIcon.astro';

export const headingIcons = {
  alert: CircleExclamationPoint,
  allies: Users,
  atla: Orbit,
  bestiary: PawPrint,
  boss: Skull,
  chest: ChestIcon,
  contents: BookOpen,
  controller: Gamepad2,
  destruction: Zap,
  duel: CircleExclamationPoint,
  dungeon: Castle,
  festival: Wheat,
  fish: Fish,
  georama: Hammer,
  gift: Gift,
  heart: Heart,
  key: KeyRound,
  kingdom: Hourglass,
  map: MapIcon,
  news: Megaphone,
  pond: Waves,
  potion: Backpack,
  spirit: Crown,
  swords: Swords,
  talk: MessageCircle,
  time: Clock,
  tip: Lightbulb,
  urn: Amphora,
  water: Droplet,
  world: Globe,
};

export type HeadingIconName = keyof typeof headingIcons;
