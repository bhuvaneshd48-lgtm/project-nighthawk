import React from 'react';
import { CloudRain, Volume2, VolumeX, Play, ArrowLeft, Radar } from 'lucide-react';
import { playNavWhoosh } from '../utils/soundEngine';

interface EditorialNavProps {
  currentRoute: 'landing' | 'war-room';
  weatherEnabled: boolean;
  sfxEnabled: boolean;
  onToggleWeather: () => void;
  onToggleSfx: () => void;
  onCinematicDive: () => void;
  onNavigate: (target: 'landing' | 'war-room', hash?: string) => void;
}

export const EditorialNav: React.FC<EditorialNavProps> = ({
  currentRoute,
  weatherEnabled,
  sfxEnabled,
  onToggleWeather,
  onToggleSfx,
  onCinematicDive,
  onNavigate,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 nav-glass">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 group text-left"
        >
          <span className="w-8 h-8 rounded-full bg-[#1A1A1A] text-[#FAF7F2] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3L2 12l5 2 5-4 5 4 5-2L12 3z" />
              <path d="M7 14l5 7 5-7" />
            </svg>
          </span>
          <span className="font-semibold tracking-tight text-[#1A1A1A] text-sm sm:text-base">
            NIGHTHAWK
          </span>
          <span className="hidden sm:inline-block text-[11px] font-mono-tech uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#E8E4DC] text-[#6B6B6B]">
            {currentRoute === 'war-room' ? 'WAR-ROOM' : 'RS(8,4)'}
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[#2D2D2D]">
          <button
            type="button"
            onClick={() => onNavigate('landing', '#flight-story')}
            className="hover:text-[#4D8FB8] transition-colors"
          >
            The Dive
          </button>
          <button
            type="button"
            onClick={() => onNavigate('landing', '#architecture')}
            className="hover:text-[#4D8FB8] transition-colors"
          >
            Architecture
          </button>
          <button
            type="button"
            onClick={() => onNavigate('landing', '#benchmarks')}
            className="hover:text-[#4D8FB8] transition-colors"
          >
            Benchmarks
          </button>
          <button
            type="button"
            onClick={() => onNavigate('war-room')}
            className={`transition-colors font-medium ${
              currentRoute === 'war-room'
                ? 'text-[#4D8FB8]'
                : 'hover:text-[#4D8FB8]'
            }`}
          >
            War-Room
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleWeather}
            title="Toggle Rain & Lightning"
            className="text-xs font-medium px-3 py-2 rounded-full border border-[#D4D0CA] bg-[#FAF7F2] hover:bg-[#FFFFFF] hover:border-[#7BAFD4] transition-all flex items-center gap-1.5"
          >
            <CloudRain className={`w-3.5 h-3.5 ${weatherEnabled ? 'text-[#4D8FB8]' : 'text-[#6B6B6B]'}`} />
            <span className="hidden sm:inline">{weatherEnabled ? 'Storm' : 'Clear'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            title="Toggle Sound Effects"
            className="text-xs font-medium px-3 py-2 rounded-full border border-[#D4D0CA] bg-[#FAF7F2] hover:bg-[#FFFFFF] hover:border-[#7BAFD4] transition-all flex items-center gap-1.5"
          >
            {sfxEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#7A9E7E]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#6B6B6B]" />
            )}
            <span className="hidden sm:inline">{sfxEnabled ? 'SFX On' : 'Muted'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playNavWhoosh();
              onCinematicDive();
            }}
            className="text-xs sm:text-sm font-medium px-3.5 py-2 rounded-full border border-[#D4D0CA] bg-[#FAF7F2] hover:bg-[#FFFFFF] hover:border-[#7BAFD4] transition-all flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 text-[#4D8FB8]" />
            <span>Auto-Dive</span>
          </button>

          {currentRoute === 'war-room' ? (
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="text-xs sm:text-sm font-medium px-4 py-2 rounded-full bg-[#1A1A1A] text-[#FAF7F2] hover:bg-[#2D2D2D] transition-all flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Overview</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('war-room')}
              className="text-xs sm:text-sm font-medium px-4 py-2 rounded-full bg-[#1A1A1A] text-[#FAF7F2] hover:bg-[#2D2D2D] transition-all flex items-center gap-1.5"
            >
              <Radar className="w-3.5 h-3.5 text-[#7BAFD4]" />
              <span>War-Room</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
