
import React from 'react';
import { Character, CharacterClass } from '../types';
import { Sword, Wand2, Ghost, Shield, Zap, Wind, Brain } from 'lucide-react';

interface CharacterCardProps {
  character: Character;
  loading: boolean;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, loading }) => {
  const rarityColors = {
    Common: 'from-slate-400 to-slate-600',
    Rare: 'from-blue-400 to-blue-600',
    Epic: 'from-purple-500 to-purple-800',
    Legendary: 'from-amber-400 to-orange-600',
  };

  const ClassIcon = () => {
    switch (character.className) {
      case CharacterClass.Mage: return <Wand2 className="w-8 h-8 text-blue-300" />;
      case CharacterClass.Rogue: return <Ghost className="w-8 h-8 text-emerald-300" />;
      case CharacterClass.Warrior: return <Sword className="w-8 h-8 text-red-400" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  if (loading) {
    return (
      <div className="w-full max-w-md mx-auto aspect-[3/4] rounded-3xl bg-slate-800 animate-pulse flex items-center justify-center border-4 border-slate-700">
        <div className="text-slate-500 font-fantasy text-xl">Summoning...</div>
      </div>
    );
  }

  return (
    <div className={`relative w-full max-w-md mx-auto bg-slate-900 rounded-3xl overflow-hidden border-4 border-slate-700 shadow-2xl transform transition-all duration-500 hover:scale-105 group`}>
      {/* Background Glow */}
      <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${rarityColors[character.rarity]}`} />
      
      {/* Header Image Area */}
      <div className="relative h-64 overflow-hidden bg-slate-800">
         <img 
            src={`https://picsum.photos/seed/${character.title}/600/800`} 
            alt={character.className}
            className="w-full h-full object-cover mix-blend-overlay opacity-60"
         />
         <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
            <span className={`text-sm font-bold bg-gradient-to-r ${rarityColors[character.rarity]} bg-clip-text text-transparent`}>
              {character.rarity}
            </span>
         </div>
         <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900 to-transparent">
            <div className="flex items-center gap-3">
               <ClassIcon />
               <div>
                  <h2 className="text-3xl font-fantasy font-bold text-white tracking-wider">
                    {character.name}
                  </h2>
                  <p className="text-slate-300 italic font-medium">{character.title}</p>
               </div>
            </div>
         </div>
      </div>

      {/* Stats and Info */}
      <div className="p-6 space-y-6 relative">
        <div className="grid grid-cols-2 gap-4">
          <StatBadge icon={<Sword size={16}/>} label="Str" value={character.attributes.strength} color="text-red-400" />
          <StatBadge icon={<Wind size={16}/>} label="Agi" value={character.attributes.agility} color="text-emerald-400" />
          <StatBadge icon={<Brain size={16}/>} label="Int" value={character.attributes.intelligence} color="text-blue-400" />
          <StatBadge icon={<Shield size={16}/>} label="Sta" value={character.attributes.stamina} color="text-orange-400" />
        </div>

        <div className="space-y-2">
          <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold">Background Lore</h4>
          <p className="text-sm text-slate-300 leading-relaxed font-light">
            {character.lore}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-800">
           <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Signature Move</span>
              <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-sm">
                {character.primaryAbility}
              </span>
           </div>
        </div>
      </div>
    </div>
  );
};

const StatBadge = ({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: number, color: string }) => (
  <div className="flex items-center gap-2 bg-black/30 p-2 rounded-xl border border-white/5">
    <div className={`${color}`}>{icon}</div>
    <div className="flex flex-col">
       <span className="text-[10px] uppercase font-bold text-slate-500">{label}</span>
       <span className="text-white font-bold">{value}</span>
    </div>
  </div>
);

export default CharacterCard;
