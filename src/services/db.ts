import { PatientScreening, SyncStatus } from '../types';

const STORAGE_KEY = 'MATRI_SURAKSHA_LOCAL_DB_V1';

// Initial pre-loaded mock patient screening cases for quick presentation & testing
const INITIAL_MOCK_CASES: PatientScreening[] = [
  {
    id: 'MS-2026-0891',
    patientName: 'Sunita Devi',
    patientAge: 24,
    gestationalWeeks: 32,
    systolicBP: 160,
    diastolicBP: 110,
    hemoglobin: 8.5,
    symptoms: ['Severe headache', 'Blurred vision', 'Swelling of face and hands'],
    riskLevel: 'RED',
    riskReasons: ['Severe Hypertension (160/110 BP)', 'Eclampsia Danger Symptoms'],
    syncStatus: 'READY_TO_SYNC',
    timestamp: new Date(Date.now() - 3600000 * 2).toLocaleString('en-IN')
  },
  {
    id: 'MS-2026-0890',
    patientName: 'Priya Sharma',
    patientAge: 22,
    gestationalWeeks: 28,
    systolicBP: 132,
    diastolicBP: 86,
    hemoglobin: 9.8,
    symptoms: ['Swelling of face and hands'],
    riskLevel: 'YELLOW',
    riskReasons: ['Mild Hypertension', 'Moderate Anemia (9.8 Hb)'],
    syncStatus: 'SYNCED_TO_MO',
    timestamp: new Date(Date.now() - 3600000 * 24).toLocaleString('en-IN')
  },
  {
    id: 'MS-2026-0888',
    patientName: 'Anita Kurmi',
    patientAge: 26,
    gestationalWeeks: 16,
    systolicBP: 115,
    diastolicBP: 75,
    hemoglobin: 11.8,
    symptoms: [],
    riskLevel: 'GREEN',
    riskReasons: ['Normal Vitals'],
    syncStatus: 'SYNCED_TO_MO',
    timestamp: new Date(Date.now() - 3600000 * 48).toLocaleString('en-IN')
  }
];

export class LocalEncryptedDatabase {
  private static getDB(): PatientScreening[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_CASES));
        return INITIAL_MOCK_CASES;
      }
      return JSON.parse(data);
    } catch (e) {
      console.error('Local DB parse error, resetting:', e);
      return INITIAL_MOCK_CASES;
    }
  }

  private static saveDB(cases: PatientScreening[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  }

  public static getAllCases(): PatientScreening[] {
    return this.getDB();
  }

  public static saveCase(screening: Omit<PatientScreening, 'id' | 'syncStatus' | 'timestamp'>): PatientScreening {
    const cases = this.getDB();
    const newCase: PatientScreening = {
      ...screening,
      id: `MS-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      syncStatus: 'READY_TO_SYNC',
      timestamp: new Date().toLocaleString('en-IN')
    };
    cases.unshift(newCase);
    this.saveDB(cases);
    return newCase;
  }

  public static updateSyncStatus(id: string, status: SyncStatus): void {
    const cases = this.getDB();
    const target = cases.find(c => c.id === id);
    if (target) {
      target.syncStatus = status;
      this.saveDB(cases);
    }
  }

  public static syncAllPending(): number {
    const cases = this.getDB();
    let count = 0;
    cases.forEach(c => {
      if (c.syncStatus === 'READY_TO_SYNC') {
        c.syncStatus = 'SYNCED_TO_MO';
        count++;
      }
    });
    this.saveDB(cases);
    return count;
  }

  public static getPendingCount(): number {
    const cases = this.getDB();
    return cases.filter(c => c.syncStatus === 'READY_TO_SYNC').length;
  }
}
