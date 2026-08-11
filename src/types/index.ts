export type LanguageCode = 'en' | 'hi' | 'mr' | 'te';

export type RiskLevel = 'RED' | 'YELLOW' | 'GREEN';

export type SyncStatus = 'READY_TO_SYNC' | 'SYNCED_TO_MO';

export interface Symptom {
  id: string;
  name: Record<LanguageCode, string>;
  isSevere: boolean;
}

export interface PatientScreening {
  id: string;
  patientName: string;
  patientAge: number;
  gestationalWeeks: number;
  systolicBP: number;
  diastolicBP: number;
  hemoglobin: number;
  symptoms: string[];
  riskLevel: RiskLevel;
  riskReasons: string[];
  syncStatus: SyncStatus;
  timestamp: string;
}

export interface FirstAidStep {
  stepNumber: number;
  text: Record<LanguageCode, string>;
  illustrationType: 'position' | 'left_side' | 'airway' | 'labor' | 'movements' | 'pressure' | 'warmth';
}

export interface FirstAidTopic {
  id: string;
  title: Record<LanguageCode, string>;
  steps: FirstAidStep[];
}

export type ViewState = 
  | 'LANGUAGE_SELECT'
  | 'DASHBOARD'
  | 'NEW_SCREENING'
  | 'RISK_RESULT'
  | 'SAVED_CASES'
  | 'FIRST_AID'
  | 'EMERGENCY_DISPATCH';
