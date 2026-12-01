import React from 'react';
import { useGym } from '../context/GymContext';
import { Machine } from '../types';
import { 
  Camera, 
  Upload, 
  ChevronRight,
  ScanLine
} from 'lucide-react';
import { getMachinePhotos } from '../data/machinePhotos';

interface HomePageProps {
  onNavigate: (tab: string, scanMode?: string) => void;
  onSelectMachine: (machine: Machine) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectMachine }) => {
  const { 
    machines
  } = useGym();

  // Specific starter machines for quick horizontal swipe
  const starterMachineIds = ['seated-chest-press', 'lat-pulldown', 'leg-press-45', 'seated-cable-row'];
  const displayDiscoverMachines = starterMachineIds
    .map(id => machines.find(m => m.id === id))
    .filter((m): m is Machine => Boolean(m));

  return (
    <div className="flex flex-col gap-4 w-full">
      
      {/* 1. Compact Dark-Mode Action Card */}
      <div className="relative w-full rounded-3xl overflow-hidden border border-zinc-800/90 bg-gradient-to-b from-[#15191C] to-[#101214] p-4 flex flex-col gap-4 select-none shadow-[0_10px_32px_rgba(0,0,0,0.5)]">
        {/* Subtle emerald ambient glow accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-12 w-40 h-40 rounded-full bg-[#22C55E]/12 blur-2xl"
        />

        {/* Header with Emerald Scanner Icon Badge */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#22C55E]/15 border border-[#22C55E]/35 flex items-center justify-center text-[#22C55E] shrink-0 shadow-[0_0_18px_rgba(34,197,94,0.16)]">
            <ScanLine size={20} strokeWidth={2.2} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-extrabold text-white tracking-tight leading-tight">
              Snap & Scan Machine
            </h2>
            <p className="text-xs text-[#9CA3AF] font-medium leading-snug mt-0.5">
              Instant machine identification & target muscles
            </p>
          </div>
        </div>

        {/* Balanced Action Buttons */}
        <div className="relative z-10 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('scan', 'ai_camera')}
            className="h-11 px-3 rounded-xl bg-[#22C55E] hover:bg-[#1ED760] active:scale-[0.98] transition-all text-black font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-[0_4px_16px_rgba(34,197,94,0.24)] cursor-pointer"
          >
            <Camera size={16} strokeWidth={2.5} />
            <span>Snap Photo</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('scan', 'upload')}
            className="h-11 px-3 rounded-xl bg-[#181B1E] hover:bg-[#202428] active:scale-[0.98] transition-all border border-zinc-800 hover:border-zinc-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Upload size={15} strokeWidth={2.2} />
            <span>Upload</span>
          </button>
        </div>
      </div>

      {/* 2. Quick-Scan Machines Row (Directly below hero card) */}
      <div className="flex flex-col gap-2.5 pt-1">
        <div className="flex items-center justify-between px-1">
          <span className="text-sm font-bold text-white tracking-tight">
            Quick-Scan Machines
          </span>
          <button
            onClick={() => onNavigate('library')}
            className="flex items-center gap-0.5 text-xs font-semibold text-[#22C55E] hover:underline"
          >
            <span>Library</span>
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Swipeable row — 2 full cards + 3rd peeking from right edge */}
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none no-scrollbar -mx-4 px-4 scroll-smooth">
          {displayDiscoverMachines.map((machine) => {
            const photos = getMachinePhotos(machine.id);
            const photoUrl = machine.frontReferenceImage || photos?.front || 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=400&q=80';
            const targetMuscle = machine.primaryMuscles[0] || machine.category;

            return (
              <div
                key={machine.id}
                onClick={() => onSelectMachine(machine)}
                className="w-[43%] min-w-[155px] max-w-[175px] bg-[#141716] border border-[#222624] hover:border-[#22C55E]/30 rounded-2xl overflow-hidden shrink-0 cursor-pointer active:scale-[0.98] transition-all"
              >
                <div className="relative h-32 w-full bg-[#0A0C0B]">
                  <img
                    src={photoUrl}
                    alt={machine.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141716] via-transparent to-transparent" />
                </div>
                <div className="p-2.5 flex flex-col gap-0.5">
                  <h4 className="text-xs font-bold text-white leading-snug">
                    {machine.name}
                  </h4>
                  <span className="text-[11px] text-[#22C55E] font-semibold">
                    {targetMuscle}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
