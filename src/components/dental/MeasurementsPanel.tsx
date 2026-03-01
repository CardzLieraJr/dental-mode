import { useState, useMemo } from 'react';
import { Download, Trash2, ChevronRight, Ruler, CornerDownRight, Filter, ArrowUpDown } from 'lucide-react';
import type { DentalMeasurement } from '@/lib/dental-data';

interface MeasurementsPanelProps {
  measurements: DentalMeasurement[];
  onRemove: (id: string) => void;
}

type SortField = 'timestamp' | 'label' | 'value';
type FilterType = 'all' | 'distance' | 'angle';

const MeasurementsPanel = ({ measurements, onRemove }: MeasurementsPanelProps) => {
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [collapsed, setCollapsed] = useState(false);

  const filtered = useMemo(() => {
    let result = [...measurements];
    if (filterType !== 'all') {
      result = result.filter(m => m.type === filterType);
    }
    result.sort((a, b) => {
      if (sortField === 'timestamp') return b.timestamp.getTime() - a.timestamp.getTime();
      if (sortField === 'label') return a.label.localeCompare(b.label);
      return b.value - a.value;
    });
    return result;
  }, [measurements, sortField, filterType]);

  const handleExportJSON = () => {
    const exportData = {
      exportDate: new Date().toISOString(),
      studyId: 'STUDY-2026-001',
      measurementCount: measurements.length,
      measurements: measurements.map(m => ({
        label: m.label,
        type: m.type,
        value: m.value,
        unit: m.unit,
        tooth: m.toothNumber ?? null,
        timestamp: m.timestamp.toISOString(),
      })),
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dental-measurements-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const distanceCount = measurements.filter(m => m.type === 'distance').length;
  const angleCount = measurements.filter(m => m.type === 'angle').length;

  return (
    <div className={`bg-card border-l border-border flex flex-col transition-all duration-200 ${collapsed ? 'w-10' : 'w-80'}`}>
      {/* Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-2.5 border-b border-border text-muted-foreground hover:text-foreground flex items-center justify-center hover:bg-secondary/50 transition-colors"
      >
        <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${collapsed ? '' : 'rotate-180'}`} />
      </button>

      {!collapsed && (
        <>
          {/* Header */}
          <div className="px-3 py-3 border-b border-border space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-foreground block">Measurements</span>
                <span className="text-[10px] text-muted-foreground">{measurements.length} recorded</span>
              </div>
              <button
                onClick={handleExportJSON}
                disabled={measurements.length === 0}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[10px] font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-30 disabled:pointer-events-none"
              >
                <Download className="w-3 h-3" />
                Export JSON
              </button>
            </div>

            {/* Quick stats */}
            <div className="flex gap-2">
              <div className="flex-1 bg-secondary rounded-md px-2 py-1.5 flex items-center gap-1.5">
                <Ruler className="w-3 h-3 text-[hsl(var(--dental-info))]" />
                <span className="text-[10px] font-mono text-foreground">{distanceCount}</span>
                <span className="text-[9px] text-muted-foreground">dist</span>
              </div>
              <div className="flex-1 bg-secondary rounded-md px-2 py-1.5 flex items-center gap-1.5">
                <CornerDownRight className="w-3 h-3 text-[hsl(var(--dental-warning))]" />
                <span className="text-[10px] font-mono text-foreground">{angleCount}</span>
                <span className="text-[9px] text-muted-foreground">angle</span>
              </div>
            </div>

            {/* Sort & Filter */}
            <div className="flex gap-1.5">
              <div className="flex-1 flex items-center gap-1 bg-secondary rounded-md px-2 py-1">
                <ArrowUpDown className="w-3 h-3 text-muted-foreground shrink-0" />
                <select
                  value={sortField}
                  onChange={(e) => setSortField(e.target.value as SortField)}
                  className="flex-1 bg-transparent text-foreground text-[10px] border-none outline-none cursor-pointer"
                >
                  <option value="timestamp">Recent</option>
                  <option value="label">Name</option>
                  <option value="value">Value</option>
                </select>
              </div>
              <div className="flex-1 flex items-center gap-1 bg-secondary rounded-md px-2 py-1">
                <Filter className="w-3 h-3 text-muted-foreground shrink-0" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value as FilterType)}
                  className="flex-1 bg-transparent text-foreground text-[10px] border-none outline-none cursor-pointer"
                >
                  <option value="all">All Types</option>
                  <option value="distance">Distance</option>
                  <option value="angle">Angle</option>
                </select>
              </div>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-6 text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-muted flex items-center justify-center">
                  <Ruler className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground">No measurements yet</p>
                <p className="text-[10px] text-muted-foreground/60 mt-0.5">Use the palette above to add</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filtered.map(m => {
                  const isAngle = m.type === 'angle';
                  return (
                    <div key={m.id} className="px-3 py-2.5 hover:bg-secondary/30 group transition-colors">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-6 h-6 rounded shrink-0 flex items-center justify-center ${
                            isAngle
                              ? 'bg-[hsl(var(--dental-warning)/.12)] text-[hsl(var(--dental-warning))]'
                              : 'bg-[hsl(var(--dental-info)/.12)] text-[hsl(var(--dental-info))]'
                          }`}>
                            {isAngle
                              ? <CornerDownRight className="w-3 h-3" />
                              : <Ruler className="w-3 h-3" />
                            }
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-medium text-foreground block truncate">{m.label}</span>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-sm font-mono font-bold text-primary">
                                {m.value}{m.unit}
                              </span>
                              {m.toothNumber && (
                                <span className="text-[9px] bg-primary/10 text-primary px-1 py-px rounded font-mono">
                                  #{m.toothNumber}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemove(m.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all shrink-0"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-[9px] text-muted-foreground/60 mt-1 ml-8 font-mono">
                        {m.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default MeasurementsPanel;
