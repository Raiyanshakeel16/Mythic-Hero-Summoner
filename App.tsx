
import React, { useState, useCallback, useEffect } from 'react';
import { Character, CharacterClass } from './types';
import { generateCharacterDetails } from './services/characterService';
import CharacterCard from './components/CharacterCard';
import { Sparkles, RefreshCw } from 'lucide-react';

const CLASSES = [CharacterClass.Mage, CharacterClass.Rogue, CharacterClass.Warrior];

function App() {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const summonHero = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const randomClass = CLASSES[Math.floor(Math.random() * CLASSES.length)];
      const newChar = await generateCharacterDetails(randomClass);
      setCharacter(newChar);
    } catch (err) {
      console.error("Failed to summon hero:", err);
      setError("The portal is unstable. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial summon on mount
  useEffect(() => {
    summonHero();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 md:p-8 selection:bg-blue-500 selection:text-white">
      {/* Decor Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
      </div>

      <header className="relative z-10 text-center mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/30 mb-2">
          <Sparkles size={16} className="text-blue-400" />
          <span className="text-xs font-bold text-blue-300 uppercase tracking-widest">Random Character Generator</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-fantasy font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500">
          Mythic Heroes
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm md:text-base font-light">
          Tap the Ancient Scroll to summon a random hero from the three legendary archetypes: Mage, Rogue, or Warrior.
        </p>
      </header>

      <main className="relative z-10 w-full flex flex-col items-center gap-8">
        {character ? (
          <CharacterCard character={character} loading={isLoading} />
        ) : (
          <div className="w-full max-w-md aspect-[3/4] bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-800 flex items-center justify-center">
             <span className="text-slate-600 font-fantasy">Empty Portal</span>
          </div>
        )}

        <button
          onClick={summonHero}
          disabled={isLoading}
          className="group relative px-8 py-4 bg-white text-slate-950 font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_40px_rgba(255,255,255,0.1)] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-white to-purple-400 opacity-0 group-hover:opacity-10 transition-opacity" />
          <span className="flex items-center gap-3">
            {isLoading ? (
              <RefreshCw className="animate-spin" size={20} />
            ) : (
              <RefreshCw size={20} />
            )}
            SUMMON NEW HERO
          </span>
        </button>

        {error && (
          <p className="text-red-400 text-sm font-medium bg-red-400/10 px-4 py-2 rounded-lg border border-red-400/20">
            {error}
          </p>
        )}
      </main>

      <footer className="mt-16 relative z-10 text-slate-600 text-xs font-medium uppercase tracking-[0.2em]">
        © {new Date().getFullYear()} Mythic Realms Inc.
      </footer>
    </div>
  );
}

export default App;
