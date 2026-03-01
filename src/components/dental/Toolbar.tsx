import { MousePointer2, Move, ZoomIn, RotateCw, Contrast, FlipHorizontal, Grid3x3 } from 'lucide-react';
import { useState } from 'react';

const tools = [
  { icon: MousePointer2, label: 'Select', id: 'select' },
  { icon: Move, label: 'Pan', id: 'pan' },
  { icon: ZoomIn, label: 'Zoom', id: 'zoom' },
  { icon: RotateCw, label: 'Rotate', id: 'rotate' },
  { icon: Contrast, label: 'W/L', id: 'wl' },
  { icon: FlipHorizontal, label: 'Flip', id: 'flip' },
  { icon: Grid3x3, label: 'Grid', id: 'grid' },
];

const Toolbar = () => {
  const [activeTool, setActiveTool] = useState('select');

  return (
    <div className="flex items-center gap-1 px-3 py-1.5 bg-card border-b border-border">
      {tools.map(tool => (
        <button
          key={tool.id}
          onClick={() => setActiveTool(tool.id)}
          title={tool.label}
          className={`p-1.5 rounded transition-all ${
            activeTool === tool.id
              ? 'bg-primary/20 text-primary'
              : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
          }`}
        >
          <tool.icon className="w-4 h-4" />
        </button>
      ))}
      <div className="w-px h-5 bg-border mx-1" />
    </div>
  );
};

export default Toolbar;
