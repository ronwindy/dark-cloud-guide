/* Shapes of the weapon statistics shown by WeaponStats.astro / WeaponCard.astro. */
export type StatKey =
  | 'WHP' | 'AT' | 'EN' | 'SP' | 'MG'
  | 'Fi' | 'Ic' | 'Th' | 'Wi' | 'Ho'
  | 'Dr' | 'Un' | 'Ma' | 'Ro' | 'Pl' | 'Be' | 'Sk' | 'Me' | 'Mi' | 'Mg';

export type Stats = Partial<Record<StatKey, number | 'N/A'>>;

export interface Weapon {
  name: string;
  /** Stats estimated from what was needed to build up to this weapon. */
  approx?: boolean;
  /** The authors have no (or no confirmed) numbers. */
  pending?: boolean;
  /** A base weapon that cannot be built up. */
  fixed?: boolean;
  ability?: string;
  stats?: Stats;
  /** Ultimate weapons only: their maximum values. */
  max?: Stats;
  note?: string;
}

export interface Tier {
  tier: 'five' | 'four' | 'three' | 'two' | 'one' | 'base';
  weapons: Weapon[];
}
