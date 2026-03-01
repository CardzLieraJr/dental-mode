// FDI Numbering (International)
export const FDI_TEETH = {
  upperRight: [18, 17, 16, 15, 14, 13, 12, 11],
  upperLeft: [21, 22, 23, 24, 25, 26, 27, 28],
  lowerLeft: [31, 32, 33, 34, 35, 36, 37, 38],
  lowerRight: [48, 47, 46, 45, 44, 43, 42, 41],
};

// Universal Numbering (US)
export const UNIVERSAL_TEETH = {
  upperRight: [1, 2, 3, 4, 5, 6, 7, 8],
  upperLeft: [9, 10, 11, 12, 13, 14, 15, 16],
  lowerLeft: [17, 18, 19, 20, 21, 22, 23, 24],
  lowerRight: [25, 26, 27, 28, 29, 30, 31, 32],
};

export const FDI_TO_UNIVERSAL: Record<number, number> = {};
const fdiFlat = [...FDI_TEETH.upperRight, ...FDI_TEETH.upperLeft, ...FDI_TEETH.lowerLeft, ...FDI_TEETH.lowerRight];
const uniFlat = [...UNIVERSAL_TEETH.upperRight, ...UNIVERSAL_TEETH.upperLeft, ...UNIVERSAL_TEETH.lowerLeft, ...UNIVERSAL_TEETH.lowerRight];
fdiFlat.forEach((fdi, i) => { FDI_TO_UNIVERSAL[fdi] = uniFlat[i]; });

export type NumberingSystem = 'FDI' | 'Universal';

export interface DentalMeasurement {
  id: string;
  label: string;
  type: 'distance' | 'angle';
  value: number;
  unit: string;
  toothNumber?: number;
  timestamp: Date;
}

export const MEASUREMENT_PRESETS = [
  { label: 'PA length', type: 'distance' as const, unit: 'mm', icon: '📏' },
  { label: 'Canal angle', type: 'angle' as const, unit: '°', icon: '📐' },
  { label: 'Crown width', type: 'distance' as const, unit: 'mm', icon: '👑' },
  { label: 'Root length', type: 'distance' as const, unit: 'mm', icon: '🦷' },
  { label: 'Bone level', type: 'distance' as const, unit: 'mm', icon: '🦴' },
  { label: 'PDL space', type: 'distance' as const, unit: 'mm', icon: '📊' },
] as const;

export interface PatientInfo {
  name: string;
  id: string;
  dob: string;
  gender: string;
  studyDate: string;
}

export const DEMO_PATIENT: PatientInfo = {
  name: 'Juan, Dela Cruz M.',
  id: 'PT-2024-0847',
  dob: '2000-03-15',
  gender: 'M',
  studyDate: '2026-02-28',
};
