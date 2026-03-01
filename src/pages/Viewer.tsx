import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import PracticeHeader from '@/components/dental/PracticeHeader';
import Toolbar from '@/components/dental/Toolbar';
import ToothSelector from '@/components/dental/ToothSelector';
import ViewportGrid from '@/components/dental/ViewportGrid';
import MeasurementsPalette from '@/components/dental/MeasurementsPalette';
import MeasurementsPanel from '@/components/dental/MeasurementsPanel';
import { DEMO_PATIENT, type DentalMeasurement, type NumberingSystem } from '@/lib/dental-data';

const Viewer = () => {
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();
  const [dentalMode, setDentalMode] = useState(true);
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [numberingSystem, setNumberingSystem] = useState<NumberingSystem>('FDI');
  const [activeViewport, setActiveViewport] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [measurements, setMeasurements] = useState<DentalMeasurement[]>([]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  // Load measurements from DB
  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data } = await supabase
        .from('measurements')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (data) {
        setMeasurements(data.map(r => ({
          id: r.id,
          label: r.label,
          type: r.type as 'distance' | 'angle',
          value: Number(r.value),
          unit: r.unit,
          toothNumber: r.tooth_number ?? undefined,
          timestamp: new Date(r.created_at),
        })));
      }
    };
    load();
  }, [user]);

  // Load viewer config from DB
  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data } = await supabase
        .from('viewer_config')
        .select('config_key, config_value')
        .eq('user_id', user.id);
      if (data) {
        for (const row of data) {
          if (row.config_key === 'dentalMode') setDentalMode(row.config_value as boolean);
          if (row.config_key === 'numberingSystem') setNumberingSystem(row.config_value as NumberingSystem);
        }
      }
    };
    load();
  }, [user]);

  // Persist viewer config
  const saveConfig = useCallback(async (key: string, value: unknown) => {
    if (!user) return;
    await supabase.from('viewer_config').upsert(
      { user_id: user.id, config_key: key, config_value: value as any },
      { onConflict: 'user_id,config_key' }
    );
  }, [user]);

  const handleToggleDentalMode = () => {
    const next = !dentalMode;
    setDentalMode(next);
    saveConfig('dentalMode', next);
  };

  const handleChangeNumbering = (ns: NumberingSystem) => {
    setNumberingSystem(ns);
    saveConfig('numberingSystem', ns);
  };

  const addMeasurement = async (m: DentalMeasurement) => {
    setMeasurements(prev => [m, ...prev]);
    if (!user) return;
    await supabase.from('measurements').insert({
      id: m.id,
      user_id: user.id,
      label: m.label,
      type: m.type,
      value: m.value,
      unit: m.unit,
      tooth_number: m.toothNumber ?? null,
    });
  };

  const removeMeasurement = async (id: string) => {
    setMeasurements(prev => prev.filter(m => m.id !== id));
    await supabase.from('measurements').delete().eq('id', id);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  if (loading) return null;

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <PracticeHeader
        patient={DEMO_PATIENT}
        dentalMode={dentalMode}
        onToggleDentalMode={handleToggleDentalMode}
        onLogout={handleLogout}
      />

      {/* Secondary toolbar */}
      <div className="flex items-center justify-between border-b border-border bg-card">
        <Toolbar />
        <div className="flex items-center gap-2 pr-3">
          <MeasurementsPalette
            isOpen={paletteOpen}
            onToggle={() => setPaletteOpen(!paletteOpen)}
            onAddMeasurement={addMeasurement}
            selectedTooth={selectedTooth}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar — Tooth Selector */}
        <div className="w-64 border-r border-border bg-card p-3 overflow-y-auto flex flex-col gap-3">
          <ToothSelector
            selectedTooth={selectedTooth}
            onSelectTooth={setSelectedTooth}
            numberingSystem={numberingSystem}
            onChangeNumbering={handleChangeNumbering}
          />

          {/* Hanging Protocol Info */}
          <div className="bg-secondary rounded-lg p-3">
            <span className="text-[10px] font-semibold text-foreground block mb-2">Hanging Protocol</span>
            <div className="grid grid-cols-2 gap-1 text-[9px] text-muted-foreground font-mono">
              <div className="bg-muted rounded p-1.5 text-center">Current</div>
              <div className="bg-muted rounded p-1.5 text-center">Prior</div>
              <div className="bg-muted rounded p-1.5 text-center">BW-R</div>
              <div className="bg-muted rounded p-1.5 text-center">BW-L</div>
            </div>
            <span className="text-[9px] text-muted-foreground mt-1.5 block">2×2 Dental Protocol</span>
          </div>

          {/* Study Info */}
          <div className="bg-secondary rounded-lg p-3 space-y-1.5 text-[10px]">
            <span className="font-semibold text-foreground block">Study Info</span>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Modality</span>
              <span className="text-foreground font-mono">IO / DX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Series</span>
              <span className="text-foreground font-mono">4</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Images</span>
              <span className="text-foreground font-mono">18</span>
            </div>
          </div>
        </div>

        {/* Viewport Grid */}
        <ViewportGrid
          activeViewport={activeViewport}
          onSelectViewport={setActiveViewport}
        />

        {/* Right Panel — Measurements */}
        <MeasurementsPanel
          measurements={measurements}
          onRemove={removeMeasurement}
        />
      </div>
    </div>
  );
};

export default Viewer;
