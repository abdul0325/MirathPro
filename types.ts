export enum Sect {
  SUNNI = 'Sunni',
  SHIA = 'Shia',
}

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
}

export interface Relative {
  id: string;
  type: 'Spouse' | 'Father' | 'Mother' | 'Son' | 'Daughter' | 'Brother' | 'Sister' | 'Grandfather' | 'Grandmother';
  count: number; // For sons/daughters/siblings
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  type: 'Cash' | 'Land' | 'Vehicle' | 'Gold' | 'Other';
  unit?: string; // e.g., 'Marla', 'Acre'
}

export interface CalculationResult {
  totalShares: number;
  heirs: HeirResult[];
  correction: 'None' | 'Awl' | 'Radd';
  log: string[];
}

export interface HeirResult {
  name: string;
  shareFragment: string; // e.g., "1/8"
  sharePercentage: number;
  cashValue: number;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  sources?: { title: string; uri: string }[];
}

export interface AppState {
  deceasedGender: Gender;
  sect: Sect;
  relatives: Relative[];
  assets: Asset[];
  showResults: boolean;
}