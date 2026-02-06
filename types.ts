
export enum CharacterClass {
  Mage = 'Mage',
  Rogue = 'Rogue',
  Warrior = 'Warrior'
}

export interface CharacterAttributes {
  strength: number;
  agility: number;
  intelligence: number;
  stamina: number;
}

export interface Character {
  name: string;
  className: CharacterClass;
  title: string;
  lore: string;
  attributes: CharacterAttributes;
  primaryAbility: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}
