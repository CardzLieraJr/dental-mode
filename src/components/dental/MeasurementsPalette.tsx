import { useState } from 'react';
import { Ruler, X, Crosshair, CornerDownRight } from 'lucide-react';
import { MEASUREMENT_PRESETS, type DentalMeasurement } from '@/lib/dental-data';

interface MeasurementsPaletteProps {
  isOpen: boolean;
  onToggle: () => void;
  onAddMeasurement: (measurement: DentalMeasurement) => void;
  selectedTooth: number | null;
}

const TOOL_ICONS: Record<string, typeof Ruler> = {
  distance: Ruler,
  angle: CornerDownRight,
};

const MeasurementsPalette = ({ isOpen, onToggle, onAddMeasurement, selectedTooth }: MeasurementsPaletteProps) => {
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const handlePresetClick = (preset: typeof MEASUREMENT_PRESETS[number]) => {
    const value = preset.type === 'angle'
      ? Math.round((Math.random() * 30 + 10) * 10) / 10
      : Math.round((Math.random() * 15 + 5) * 10) / 10;

    const measurement: DentalMeasurement = {
      id: crypto.randomUUID(),
      label: preset.label,
      type: preset.type,
      value,
      unit: preset.unit,
      toothNumber: selectedTooth ?? undefined,
      timestamp: new Date(),
    };

    onAddMeasurement(measurement);
    setLastAdded(preset.label);
    setTimeout(() => setLastAdded(null), 1500);
  };

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium transition-all ${
          isOpen
            ? 'bg-primary text-primary-foreground dental-glow'
            : 'bg-secondary text-secondary-foreground hover:bg-accent'
        }`}
      >
        <Crosshair className="w-4 h-4" />
        Measurements
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-2xl z-50">
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-border">
            <div>
              <span className="text-xs font-semibold text-foreground block">Dental Presets</span>
              <span className="text-[9px] text-muted-foreground">One-click measurement tools</span>
            </div>
            <button onClick={onToggle} className="text-muted-foreground hover:text-foreground p-1 rounded hover:bg-secondary transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-1.5 space-y-0.5">
            {MEASUREMENT_PRESETS.map((preset, i) => {
              const Icon = TOOL_ICONS[preset.type] || Ruler;
              const justAdded = lastAdded === preset.label;
              return (
                <button
                  key={i}
                  onClick={() => handlePresetClick(preset)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs transition-all text-left group ${
                    justAdded
                      ? 'bg-primary/15 border border-primary/30'
                      : 'hover:bg-secondary border border-transparent'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                    justAdded
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground group-hover:bg-accent group-hover:text-accent-foreground'
                  }`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-foreground flex items-center gap-1.5">
                      {preset.label}
                      {justAdded && (
                        <span className="text-[9px] text-primary font-normal">✓ Added</span>
                      )}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {preset.type === 'distance' ? 'Distance tool' : 'Angle tool'} · Auto-labeled "{preset.label}"
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground shrink-0">{preset.unit}</span>
                </button>
              );
            })}
          </div>

          {selectedTooth ? (
            <div className="mx-3 mb-2.5 mt-1 flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-md px-2.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] text-primary font-mono">Auto-tag → Tooth #{selectedTooth}</span>
            </div>
          ) : (
            <div className="mx-3 mb-2.5 mt-1 text-[10px] text-muted-foreground/60 text-center py-1">
              Select a tooth to auto-tag measurements
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MeasurementsPalette;
