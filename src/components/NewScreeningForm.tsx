import React, { useState } from 'react';
import { LanguageCode, PatientScreening } from '../types';
import { TRANSLATIONS } from '../services/translations';
import { assessPatientRisk } from '../services/triageEngine';
import { LocalEncryptedDatabase } from '../services/db';
import { VoiceEngine } from '../services/voice';
import { ArrowLeft, Mic, Activity, CheckSquare, Square } from 'lucide-react';

interface NewScreeningFormProps {
  language: LanguageCode;
  onBack: () => void;
  onScreeningComplete: (result: PatientScreening) => void;
}

export const NewScreeningForm: React.FC<NewScreeningFormProps> = ({
  language,
  onBack,
  onScreeningComplete,
}) => {
  const t = TRANSLATIONS[language];

  const [patientName, setPatientName] = useState('Sunita Devi');
  const [patientAge, setPatientAge] = useState<number>(24);
  const [gestationalWeeks, setGestationalWeeks] = useState<number>(32);
  const [systolicBP, setSystolicBP] = useState<number>(160);
  const [diastolicBP, setDiastolicBP] = useState<number>(110);
  const [hemoglobin, setHemoglobin] = useState<number>(8.5);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([
    'Severe headache',
    'High Blood Pressure (160/110 BP)'
  ]);

  const [isMicListening, setIsMicListening] = useState(false);

  const availableSymptoms = [
    t.symHeadache,
    t.symBpHigh,
    t.symBleeding,
    t.symSeizures,
    t.symAbdominalPain,
    t.symSwelling,
    t.symBlurredVision
  ];

  const toggleSymptom = (sym: string) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  const handleVoiceInputSymptom = () => {
    setIsMicListening(true);
    VoiceEngine.startListening(
      language,
      (spokenText) => {
        setIsMicListening(false);
        const lowerSpoken = spokenText.toLowerCase();

        // Dictionary of multi-lingual keywords mapping to symptom indices
        const symptomMap: { keywords: string[]; symIndex: number }[] = [
          { keywords: ['headache', 'head', 'सिरदर्द', 'डोकेदुखी', 'तలనొప్పి', 'दर्द', 'pain'], symIndex: 0 },
          { keywords: ['bp', 'pressure', '160', '110', 'बीपी', 'रक्तदाब', 'रक्तचाप', 'उच्च'], symIndex: 1 },
          { keywords: ['bleeding', 'blood', 'रक्तस्राव', 'खून', 'रक्त', 'योनि', 'రక్తస్రావం'], symIndex: 2 },
          { keywords: ['seizure', 'convulsion', 'fits', 'दौरे', 'झटके', 'अस्वस्थता', 'ఫిట్స్'], symIndex: 3 },
          { keywords: ['abdominal', 'stomach', 'belly', 'पेट', 'पोट', 'कोटा', 'ऊपरी'], symIndex: 4 },
          { keywords: ['swelling', 'edema', 'swell', 'सूजन', 'सूज', 'वापु', 'सूजणे'], symIndex: 5 },
          { keywords: ['vision', 'blurred', 'blur', 'eye', 'धुंधला', 'दृष्टि', 'नजर', 'చూపు'], symIndex: 6 }
        ];

        let matched = false;
        symptomMap.forEach(item => {
          if (item.keywords.some(kw => lowerSpoken.includes(kw))) {
            const symName = availableSymptoms[item.symIndex];
            if (symName && !selectedSymptoms.includes(symName)) {
              setSelectedSymptoms(prev => [...prev, symName]);
            }
            matched = true;
          }
        });

        // Fallback: If no predefined keyword matched, append raw spoken text
        if (!matched) {
          if (!selectedSymptoms.includes(spokenText)) {
            setSelectedSymptoms(prev => [...prev, spokenText]);
          }
        }
      },
      (err) => {
        console.warn('STT New Screening Notice:', err);
        setIsMicListening(false);
      },
      () => setIsMicListening(false)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const assessment = assessPatientRisk(
      systolicBP,
      diastolicBP,
      hemoglobin,
      selectedSymptoms
    );

    const saved = LocalEncryptedDatabase.saveCase({
      patientName: patientName || 'Anonymous Patient',
      patientAge,
      gestationalWeeks,
      systolicBP,
      diastolicBP,
      hemoglobin,
      symptoms: selectedSymptoms,
      riskLevel: assessment.riskLevel,
      riskReasons: assessment.reasons
    });

    onScreeningComplete(saved);
  };

  return (
    <>
      <div className="app-header">
        <div className="nav-back-bar" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>{t.patientDetails}</span>
        </div>
      </div>

      <div className="view-content">
        <form
          onSubmit={handleSubmit}
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#4a5568' }}>
              {t.patientName}
            </label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #cbd5e0',
                fontSize: '0.95rem',
                marginTop: '4px'
              }}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#4a5568' }}>
                {t.patientAge}
              </label>
              <input
                type="number"
                value={patientAge}
                onChange={(e) => setPatientAge(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e0',
                  fontSize: '0.95rem',
                  marginTop: '4px'
                }}
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#4a5568' }}>
                {t.gestationalWeeks}
              </label>
              <input
                type="number"
                value={gestationalWeeks}
                onChange={(e) => setGestationalWeeks(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e0',
                  fontSize: '0.95rem',
                  marginTop: '4px'
                }}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e53935' }}>
                {t.bpSystolic}
              </label>
              <input
                type="number"
                value={systolicBP}
                onChange={(e) => setSystolicBP(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #e53935',
                  fontSize: '0.95rem',
                  marginTop: '4px',
                  fontWeight: 700
                }}
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e53935' }}>
                {t.bpDiastolic}
              </label>
              <input
                type="number"
                value={diastolicBP}
                onChange={(e) => setDiastolicBP(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #e53935',
                  fontSize: '0.95rem',
                  marginTop: '4px',
                  fontWeight: 700
                }}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#4a5568' }}>
              {t.hemoglobin}
            </label>
            <input
              type="number"
              step="0.1"
              value={hemoglobin}
              onChange={(e) => setHemoglobin(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #cbd5e0',
                fontSize: '0.95rem',
                marginTop: '4px'
              }}
              required
            />
          </div>

          <div style={{ marginTop: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2d3748' }}>
                {t.selectSymptoms}
              </label>
              <button
                type="button"
                onClick={handleVoiceInputSymptom}
                style={{
                  background: isMicListening ? '#fed7d7' : '#ebf8ff',
                  border: '1px solid #90cdf4',
                  color: '#2b6cb0',
                  padding: '4px 8px',
                  borderRadius: '16px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer'
                }}
              >
                <Mic size={14} />
                {isMicListening ? 'Listening...' : 'Voice Input'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {availableSymptoms.map((sym) => {
                const checked = selectedSymptoms.includes(sym);
                return (
                  <div
                    key={sym}
                    onClick={() => toggleSymptom(sym)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: checked ? '#fff5f5' : '#f7fafc',
                      border: checked ? '1px solid #feb2b2' : '1px solid #edf2f7',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: checked ? 700 : 500,
                      color: checked ? '#c53030' : '#4a5568'
                    }}
                  >
                    {checked ? <CheckSquare size={18} color="#e53935" /> : <Square size={18} color="#a0aec0" />}
                    <span>{sym}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #e53935, #c62828)',
              color: '#ffffff',
              border: 'none',
              fontSize: '1.1rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '10px',
              boxShadow: '0 4px 12px rgba(229, 57, 53, 0.3)'
            }}
          >
            <Activity size={20} />
            <span>{t.calculateRisk}</span>
          </button>
        </form>
      </div>
    </>
  );
};
