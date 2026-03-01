import { Maximize2, ZoomIn, RotateCw } from 'lucide-react';

interface ViewportProps {
  label: string;
  sublabel: string;
  active?: boolean;
  onClick?: () => void;
}

const Viewport = ({ label, sublabel, active, onClick }: ViewportProps) => (
  <div
    onClick={onClick}
    className={`relative bg-dental-viewport rounded flex flex-col items-center justify-center cursor-pointer transition-all group ${
      active ? 'ring-1 ring-primary' : 'ring-1 ring-dental-viewport-border hover:ring-muted-foreground/30'
    }`}
  >
    {/* Viewport overlay info */}
    <div className="absolute top-2 left-3 flex flex-col gap-0.5">
      <span className="text-[10px] font-semibold text-primary font-mono">{label}</span>
      <span className="text-[10px] text-muted-foreground">{sublabel}</span>
    </div>

    {/* Viewport tools */}
    <div className="absolute top-2 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-1 rounded bg-secondary/50 text-muted-foreground hover:text-foreground">
        <ZoomIn className="w-3 h-3" />
      </button>
      <button className="p-1 rounded bg-secondary/50 text-muted-foreground hover:text-foreground">
        <RotateCw className="w-3 h-3" />
      </button>
      <button className="p-1 rounded bg-secondary/50 text-muted-foreground hover:text-foreground">
        <Maximize2 className="w-3 h-3" />
      </button>
    </div>

    {/* DICOM-style crosshairs */}
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
      <div className="w-px h-full bg-muted-foreground/20 absolute" />
      <div className="h-px w-full bg-muted-foreground/20 absolute" />
    </div>

    {/* Placeholder content */}
    <div className="text-muted-foreground/30 text-center">
      <div className="w-16 h-16 rounded-full border border-muted-foreground/20 flex items-center justify-center mb-2 mx-auto">
        <span className="text-2xl">🦷</span>
      </div>
      <span className="text-[10px]">{sublabel}</span>
    </div>

    {/* Bottom info bar */}
    <div className="absolute bottom-2 left-3 right-3 flex justify-between text-[9px] text-muted-foreground font-mono">
      <span>W: 4000 L: 2000</span>
      <span>512 × 512</span>
    </div>
  </div>
);

interface ViewportGridProps {
  activeViewport: number;
  onSelectViewport: (index: number) => void;
}

const ViewportGrid = ({ activeViewport, onSelectViewport }: ViewportGridProps) => {
  const viewports = [
    { label: 'Current', sublabel: 'Periapical #14' },
    { label: 'Prior', sublabel: 'Prior Exam — Same Modality' },
    { label: 'BW-R', sublabel: 'Bitewing Right' },
    { label: 'BW-L', sublabel: 'Bitewing Left' },
  ];

  return (
    <div className="viewport-grid flex-1 bg-background p-0.5 rounded">
      {viewports.map((vp, i) => (
        <Viewport
          key={i}
          label={vp.label}
          sublabel={vp.sublabel}
          active={activeViewport === i}
          onClick={() => onSelectViewport(i)}
        />
      ))}
    </div>
  );
};

export default ViewportGrid;
