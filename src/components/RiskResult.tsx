import React, { useState } from 'react';
import { PatientScreening, LanguageCode } from '../types';
import { TRANSLATIONS } from '../services/translations';
import { LocalEncryptedDatabase } from '../services/db';
import { VoiceEngine } from '../services/voice';
import {
  ArrowLeft,
  AlertTriangle,
  FileText,
  Send,
  Ambulance,
  CheckCircle2,
  Clock,
  X,
  Volume2
} from 'lucide-react';

interface RiskResultProps {
  screening: PatientScreening;
  language: LanguageCode;
  onBack: () => void;
  onNavigateToDispatch: () => void;
  isOnlineSimulated: boolean;
}

export const RiskResult: React.FC<RiskResultProps> = ({
  screening,
  language,
  onBack,
  onNavigateToDispatch,
  isOnlineSimulated,
}) => {
  const t = TRANSLATIONS[language];
  const [currentSyncStatus, setCurrentSyncStatus] = useState(screening.syncStatus);
  const [showActionsModal, setShowActionsModal] = useState(false);

  // Auto-speak clinical incident response guidance on component load
  React.useEffect(() => {
    const symptomsText = screening.symptoms.join(', ') || 'Severe Hypertension';
    VoiceEngine.speakIncidentGuidance(symptomsText, language);
  }, []);

  const handleSendAlertToMO = () => {
    if (isOnlineSimulated) {
      LocalEncryptedDatabase.updateSyncStatus(screening.id, 'SYNCED_TO_MO');
      setCurrentSyncStatus('SYNCED_TO_MO');
      VoiceEngine.speakText(`${t.syncedToMO}`, language);
    } else {
      LocalEncryptedDatabase.updateSyncStatus(screening.id, 'READY_TO_SYNC');
      setCurrentSyncStatus('READY_TO_SYNC');
      VoiceEngine.speakText(`Alert queued locally. ${t.readyToSync}`, language);
    }
  };

  const handleReadResultAudio = () => {
    const symptomsText = screening.symptoms.join(', ') || 'Severe Hypertension';
    const alertMessage = `${t.highRiskRed}. Patient ${screening.patientName}. Vitals ${screening.systolicBP} over ${screening.diastolicBP} BP. Symptoms: ${symptomsText}.`;
    VoiceEngine.speakText(alertMessage, language, () => {
      VoiceEngine.speakIncidentGuidance(symptomsText, language);
    });
  };

  return (
    <>
      <div className="app-header">
        <div className="nav-back-bar" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Risk Result</span>
        </div>
      </div>

      <div className="view-content">
        {/* Hackathon Logo matching Screen 5 in image_5.png */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
          <div className="hackathon-logo-icon" style={{ width: 24, height: 24, fontSize: '0.65rem' }}>SDG</div>
          <div className="hackathon-title" style={{ fontSize: '0.7rem' }}>{t.hackathonTag}</div>
        </div>

        {/* Header matching Screen 5 in image_5.png */}
        <div className={`risk-result-header ${screening.riskLevel}`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: 4 }}>
            <AlertTriangle size={28} />
            <h2 className="risk-title-text">{t.highRiskRed}</h2>
          </div>
          <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>
            Patient ID: {screening.id} | {screening.patientName} (Age {screening.patientAge})
          </p>
        </div>

        {/* Symptom summary text box matching image_5.png */}
        <div className="symptoms-summary-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <strong style={{ fontSize: '0.9rem', color: '#2d3748' }}>{t.symptomsSummaryLabel}</strong>
            <button
              onClick={handleReadResultAudio}
              style={{
                background: '#edf2f7',
                border: 'none',
                padding: '4px 8px',
                borderRadius: '12px',
                fontSize: '0.75rem',
                color: '#2b6cb0',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4
              }}
            >
              <Volume2 size={14} /> Listen
            </button>
          </div>

          <p style={{ fontSize: '0.95rem', color: '#1a202c', fontWeight: 700, lineHeight: 1.4 }}>
            Symptoms: {screening.symptoms.length > 0 ? screening.symptoms.join(', ') : 'Severe hypertension'}, {screening.systolicBP}/{screening.diastolicBP} BP.
          </p>

          <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px dashed #e2e8f0', fontSize: '0.8rem', color: '#4a5568' }}>
            <strong>Risk Triggers:</strong> {screening.riskReasons.join(' • ')}
          </div>
        </div>

        {/* Direct Action Buttons matching Screen 4 in image_5.png */}
        <div style={{ marginTop: 4 }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1a202c', marginBottom: 8 }}>
            {t.directAction}
          </h3>

          <div className="action-buttons-group">
            {/* Button 1: View Immediate Actions */}
            <button
              className="action-btn-outline"
              onClick={() => setShowActionsModal(true)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FileText size={20} color="#1e88e5" />
                <span>{t.viewImmediateActions}</span>
              </div>
            </button>

            {/* Button 2: Send Emergency Alert to MO */}
            <button
              className="action-btn-outline"
              onClick={handleSendAlertToMO}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Send size={20} color="#e53935" />
                <span>{t.sendAlertToMO}</span>
              </div>

              <div
                className={`sync-status-badge ${
                  currentSyncStatus === 'SYNCED_TO_MO' || isOnlineSimulated ? 'SYNCED_TO_MO' : 'READY_TO_SYNC'
                }`}
                style={{ marginTop: 4 }}
              >
                {currentSyncStatus === 'SYNCED_TO_MO' || isOnlineSimulated ? (
                  <>
                    <CheckCircle2 size={12} />
                    <span>{t.syncedToMO}</span>
                  </>
                ) : (
                  <>
                    <Clock size={12} />
                    <span>{t.readyToSync}</span>
                  </>
                )}
              </div>
            </button>

            {/* Button 3: Coordinate Transport */}
            <button
              className="action-btn-outline"
              onClick={onNavigateToDispatch}
              style={{ background: '#fffde7', borderColor: '#fbc02d' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Ambulance size={20} color="#d77700" />
                <span style={{ color: '#8c4e00' }}>{t.coordinateTransport}</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Immediate Clinical Protocol Modal */}
      {showActionsModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#e53935' }}>
                {t.immediateClinicalActions}
              </h3>
              <button
                onClick={() => setShowActionsModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}
              >
                <X size={22} />
              </button>
            </div>

            <div style={{ fontSize: '0.85rem', color: '#2d3748', lineHeight: 1.5, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div><strong>1. Position:</strong> Place mother immediately on her left side (Left Lateral Recumbent position).</div>
              <div><strong>2. Airway:</strong> Ensure mouth and airway are clear of obstruction. Do not restrain if seizing.</div>
              <div><strong>3. IV Line:</strong> Prepare 16G/18G wide-bore IV cannula for fluid resuscitation.</div>
              <div><strong>4. Oxygen:</strong> Administer high-flow oxygen at 6-8 L/min if cyanotic or dyspneic.</div>
              <div><strong>5. Referral:</strong> Dispatch emergency transport to First Referral Unit (FRU) without delay.</div>
            </div>

            <button
              onClick={() => setShowActionsModal(false)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                background: '#edf2f7',
                border: 'none',
                fontWeight: 700,
                color: '#2d3748',
                cursor: 'pointer',
                marginTop: 6
              }}
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
