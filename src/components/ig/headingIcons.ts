/* Line icons for the section headings (Section.astro), one per subject. Where a heading is also in a
   page's "On this page" list (Toc.astro), use the same picture there. */
import {
  Amphora, Backpack, BedDouble, BookOpen, Castle, CircleExclamationPoint, Clock, Crown, Droplet, Fish, Gamepad2,
  Gem, Gift, Globe, Hammer, Heart, Hourglass, House, KeyRound, Layers, Lightbulb, Map as MapIcon, Megaphone, MessageCircle,
  Cat, Moon, Orbit, PawPrint, Skull, Sun, Sword, Swords, Users, Waves, Wheat, Wind, Zap,
} from '@lucide/astro';
import ChestIcon from './ChestIcon.astro';

export const headingIcons = {
  alert: CircleExclamationPoint,
  allies: Users,
  atla: Orbit,
  bed: BedDouble,
  bestiary: PawPrint,
  boss: Skull,
  cat: Cat,
  chest: ChestIcon,
  contents: BookOpen,
  controller: Gamepad2,
  destruction: Zap,
  duel: CircleExclamationPoint,
  dungeon: Castle,
  festival: Wheat,
  fish: Fish,
  floors: Layers,
  gem: Gem,
  georama: Hammer,
  gift: Gift,
  hammer: Hammer,
  heart: Heart,
  key: KeyRound,
  kingdom: Hourglass,
  map: MapIcon,
  moon: Moon,
  news: Megaphone,
  pond: Waves,
  potion: Backpack,
  spirit: Crown,
  sun: Sun,
  sword: Sword,
  swords: Swords,
  talk: MessageCircle,
  time: Clock,
  tip: Lightbulb,
  urn: Amphora,
  village: House,
  water: Droplet,
  windmill: Wind,
  world: Globe,
};

export type HeadingIconName = keyof typeof headingIcons;
