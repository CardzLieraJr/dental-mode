import { Activity, Moon, Sun, LogOut, Settings, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { PatientInfo } from '@/lib/dental-data';

interface PracticeHeaderProps {
  patient: PatientInfo;
  dentalMode: boolean;
  onToggleDentalMode: () => void;
  onLogout: () => void;
}

const PracticeHeader = ({ patient, dentalMode, onToggleDentalMode, onLogout }: PracticeHeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-card border-b border-border h-14">
      {/* Back + Practice Name */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/dashboard')}
          className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          title="Back to Dashboard"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          🦷
          <span className="font-semibold text-foreground tracking-tight">Dental</span>
         
        </div>
        <div className="w-px h-6 bg-border" />
        <span className="text-xs text-muted-foreground">Practice Header</span>
      </div>

      {/* Patient Info */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-muted-foreground">Patient: </span>
            <span className="font-semibold text-foreground">{patient.name}</span>
          </div>
          <div>
            <span className="text-muted-foreground">ID: </span>
            <span className="font-mono text-foreground">{patient.id}</span>
          </div>
          <div>
            <span className="text-muted-foreground">DOB: </span>
            <span className="text-foreground">{patient.dob}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Study: </span>
            <span className="text-foreground">{patient.studyDate}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleDentalMode}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            dentalMode
              ? 'bg-primary/20 text-primary border border-primary/30'
              : 'bg-secondary text-secondary-foreground border border-border'
          }`}
        >
        
          Dental Mode
        </button>
        <button className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
          <Settings className="w-4 h-4" />
        </button>
        <button
          onClick={onLogout}
          className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-secondary transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

export default PracticeHeader;
