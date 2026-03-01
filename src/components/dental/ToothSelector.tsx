import { useMemo } from 'react';
import { FDI_TEETH, UNIVERSAL_TEETH, type NumberingSystem } from '@/lib/dental-data';

interface ToothSelectorProps {
  selectedTooth: number | null;
  onSelectTooth: (tooth: number | null) => void;
  numberingSystem: NumberingSystem;
  onChangeNumbering: (system: NumberingSystem) => void;
}

/** Realistic molar-style tooth SVG */
const MolarIcon = ({ selected, isUpper }: { selected: boolean; isUpper: boolean }) => (
  <svg
    viewBox="0 0 20 32"
    className="w-full h-full"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ transform: isUpper ? 'none' : 'scaleY(-1)' }}
  >
    {/* Crown */}
    <path
      d="M3 12C3 8 5 6 10 6C15 6 17 8 17 12C17 14 16 15 14.5 15.5C13 16 12 15.5 10 15.5C8 15.5 7 16 5.5 15.5C4 15 3 14 3 12Z"
      fill={selected ? 'hsl(var(--primary))' : 'hsl(var(--dental-surface))'}
      stroke={selected ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground) / 0.35)'}
      strokeWidth="1"
    />
    {/* Crown detail */}
    <path
      d="M7 9.5C8 10.5 12 10.5 13 9.5"
      stroke={selected ? 'hsl(var(--primary-foreground) / 0.3)' : 'hsl(var(--muted-foreground) / 0.2)'}
      strokeWidth="0.6"
      strokeLinecap="round"
    />
    {/* Roots */}
    <path
      d="M7 15.5C7 18 6 22 5.5 25C5.3 26 5.8 26.5 6.5 25C7.5 22.5 7.5 19 8 16"
      stroke={selected ? 'hsl(var(--primary) / 0.7)' : 'hsl(var(--muted-foreground) / 0.25)'}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M13 15.5C13 18 14 22 14.5 25C14.7 26 14.2 26.5 13.5 25C12.5 22.5 12.5 19 12 16"
      stroke={selected ? 'hsl(var(--primary) / 0.7)' : 'hsl(var(--muted-foreground) / 0.25)'}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M10 15.5C10 18.5 10 23 10 25.5"
      stroke={selected ? 'hsl(var(--primary) / 0.5)' : 'hsl(var(--muted-foreground) / 0.15)'}
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

const ToothSelector = ({ selectedTooth, onSelectTooth, numberingSystem, onChangeNumbering }: ToothSelectorProps) => {
  const teeth = numberingSystem === 'FDI' ? FDI_TEETH : UNIVERSAL_TEETH;

  const ToothButton = useMemo(() => {
    const Btn = ({ num, isUpper }: { num: number; isUpper: boolean }) => {
      const isSelected = selectedTooth === num;
      return (
        <button
          onClick={() => onSelectTooth(isSelected ? null : num)}
          className="group relative flex flex-col items-center transition-all duration-100"
          title={`Tooth ${num}`}
        >
          <div
            className={`w-[18px] h-[26px] transition-all duration-100 ${
              isSelected
                ? 'drop-shadow-[0_0_5px_hsl(var(--primary)/0.7)] scale-[1.15]'
                : 'opacity-60 group-hover:opacity-100 group-hover:scale-105'
            }`}
          >
            <MolarIcon selected={isSelected} isUpper={isUpper} />
          </div>
          <span
            className={`text-[7px] font-mono leading-none mt-px transition-colors ${
              isSelected
                ? 'text-primary font-bold'
                : 'text-muted-foreground/60 group-hover:text-muted-foreground'
            }`}
          >
            {num}
          </span>
        </button>
      );
    };
    Btn.displayName = 'ToothButton';
    return Btn;
  }, [selectedTooth, onSelectTooth]);

  return (
    <div className="bg-card border border-border rounded-lg p-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-foreground uppercase tracking-wider">Tooth Chart</span>
        <div className="flex bg-muted rounded p-px">
          {(['FDI', 'Universal'] as NumberingSystem[]).map(sys => (
            <button
              key={sys}
              onClick={() => onChangeNumbering(sys)}
              className={`px-1.5 py-0.5 rounded text-[9px] font-medium transition-colors ${
                numberingSystem === sys
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {sys === 'Universal' ? 'UNS' : sys}
            </button>
          ))}
        </div>
      </div>

      {/* Right / Left labels */}
      <div className="flex justify-between px-1 mb-0.5">
        <span className="text-[7px] text-muted-foreground/50 font-mono">R</span>
        <span className="text-[7px] text-muted-foreground/50 font-mono">L</span>
      </div>

      {/* Upper jaw */}
      <div className="flex justify-center items-end gap-[1px]">
        {teeth.upperRight.map(n => (
          <ToothButton key={n} num={n} isUpper />
        ))}
        <div className="w-[2px] h-6 bg-primary/20 mx-[2px] rounded-full self-center" />
        {teeth.upperLeft.map(n => (
          <ToothButton key={n} num={n} isUpper />
        ))}
      </div>

      {/* Jaw midline */}
      <div className="relative my-1.5 mx-2">
        <div className="border-t border-dashed border-muted-foreground/20" />
      </div>

      {/* Lower jaw */}
      <div className="flex justify-center items-start gap-[1px]">
        {teeth.lowerRight.map(n => (
          <ToothButton key={n} num={n} isUpper={false} />
        ))}
        <div className="w-[2px] h-6 bg-primary/20 mx-[2px] rounded-full self-center" />
        {teeth.lowerLeft.map(n => (
          <ToothButton key={n} num={n} isUpper={false} />
        ))}
      </div>

      {/* Selection indicator */}
      {selectedTooth && (
        <div className="mt-2 flex items-center justify-between bg-primary/10 border border-primary/20 rounded px-2 py-1">
          <div className="flex items-center gap-1.5">
            <div className="w-3.5 h-5">
              <MolarIcon selected isUpper />
            </div>
            <span className="text-[10px] text-primary font-bold font-mono">#{selectedTooth}</span>
          </div>
          <button
            onClick={() => onSelectTooth(null)}
            className="text-[9px] text-muted-foreground hover:text-foreground transition-colors px-1"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default ToothSelector;
