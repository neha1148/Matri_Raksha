import { RiskLevel } from '../types';

export interface AssessmentResult {
  riskLevel: RiskLevel;
  reasons: string[];
}

export function assessPatientRisk(
  systolicBP: number,
  diastolicBP: number,
  hemoglobin: number,
  symptoms: string[]
): AssessmentResult {
  const reasons: string[] = [];
  let isRed = false;
  let isYellow = false;

  // 1. Blood Pressure Triage
  if (systolicBP >= 160 || diastolicBP >= 110) {
    isRed = true;
    reasons.push(`Severe Hypertension (${systolicBP}/${diastolicBP} mmHg)`);
  } else if (systolicBP >= 140 || diastolicBP >= 90) {
    isRed = true;
    reasons.push(`Hypertension / Pre-eclampsia Stage (${systolicBP}/${diastolicBP} mmHg)`);
  } else if (systolicBP >= 130 || diastolicBP >= 85) {
    isYellow = true;
    reasons.push(`Mildly Elevated BP (${systolicBP}/${diastolicBP} mmHg)`);
  }

  // 2. Hemoglobin (Anemia) Triage
  if (hemoglobin < 7.0) {
    isRed = true;
    reasons.push(`Severe Anemia (Hb ${hemoglobin} g/dL)`);
  } else if (hemoglobin < 11.0) {
    isYellow = true;
    reasons.push(`Moderate Anemia (Hb ${hemoglobin} g/dL)`);
  }

  // 3. Symptom Checklist Triage
  const severeSymptoms = [
    'Vaginal bleeding',
    'Seizures / Convulsions',
    'Severe headache',
    'Blurred vision',
    'Severe upper abdominal pain'
  ];

  symptoms.forEach(sym => {
    if (severeSymptoms.some(s => sym.toLowerCase().includes(s.toLowerCase()))) {
      isRed = true;
      reasons.push(`Danger Symptom Present: ${sym}`);
    } else if (sym.toLowerCase().includes('swelling')) {
      isYellow = true;
      reasons.push(`Edema Sign: ${sym}`);
    }
  });

  if (isRed) {
    return {
      riskLevel: 'RED',
      reasons: reasons.length > 0 ? reasons : ['High Risk Clinical Criteria Met']
    };
  }

  if (isYellow) {
    return {
      riskLevel: 'YELLOW',
      reasons: reasons.length > 0 ? reasons : ['Moderate Risk Monitoring Required']
    };
  }

  return {
    riskLevel: 'GREEN',
    reasons: ['All Vitals & Symptoms Within Normal Reference Range']
  };
}
