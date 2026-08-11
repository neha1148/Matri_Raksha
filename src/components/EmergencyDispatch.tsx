import React, { useState } from 'react';
import { LanguageCode, PatientScreening } from '../types';
import { TRANSLATIONS } from '../services/translations';
import { VoiceEngine } from '../services/voice';
import { ArrowLeft, Ambulance, PhoneCall, MapPin, CheckCircle2, Clock } from 'lucide-react';

interface EmergencyDispatchProps {
  language: LanguageCode;
  onBack: () => void;
  selectedPatient?: PatientScreening | null;
}

export const EmergencyDispatch: React.FC<EmergencyDispatchProps> = ({
  language,
  onBack,
  selectedPatient,
}) => {
  const t = TRANSLATIONS[language];
  const [isDispatched, setIsDispatched] = useState(true);
  const [etaMinutes, setEtaMinutes] = useState(12);

  const handleDispatch = () => {
    setIsDispatched(true);
    VoiceEngine.speakText(`${t.dispatchSuccess}. ${t.eta}`, language);
  };

  const handleCallMo = () => {
    VoiceEngine.speakText(`Calling PHC Medical Officer hotline...`, language);
    alert('Simulating direct call to PHC Medical Officer (1800-ASHA-HELP)');
  };

  return (
    <>
      <div className="app-header">
        <div className="nav-back-bar" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>{t.emergencyDispatch}</span>
        </div>
      </div>

      <div className="view-content">
        <div
          style={{
            background: '#fffde7',
            border: '2px solid #fdd835',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 4px 12px rgba(253, 216, 53, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: '#fdd835',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#212121'
              }}
            >
              <Ambulance size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1a202c' }}>
                {t.dispatchTitle}
              </h2>
              {selectedPatient && (
                <span style={{ fontSize: '0.8rem', color: '#e53935', fontWeight: 700 }}>
                  High Risk Patient: {selectedPatient.patientName} ({selectedPatient.id})
                </span>
              )}
            </div>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '10px',
              padding: '12px',
              border: '1px solid #e2e8f0',
              fontSize: '0.85rem',
              lineHeight: 1.5,
              color: '#2d3748',
              display: 'flex',
              flexDirection: 'column',
              gap: 6
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={16} color="#e53935" />
              <span><strong>{t.pickupLocation}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={16} color="#1e88e5" />
              <span><strong>{t.destination}</strong></span>
            </div>
          </div>

          {isDispatched ? (
            <div
              style={{
                background: '#e6fffa',
                border: '1px solid #81e6d9',
                borderRadius: '12px',
                padding: '14px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6
              }}
            >
              <CheckCircle2 size={32} color="#319795" />
              <strong style={{ fontSize: '1rem', color: '#234e52' }}>
                {t.ambulanceStatus}
              </strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.85rem', color: '#2c7a7b', fontWeight: 600 }}>
                <Clock size={16} />
                <span>{t.eta}</span>
              </div>
            </div>
          ) : (
            <button
              onClick={handleDispatch}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                background: '#fdd835',
                color: '#212121',
                border: 'none',
                fontSize: '1rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8
              }}
            >
              <Ambulance size={20} />
              <span>Confirm 108 Emergency Transport Dispatch</span>
            </button>
          )}

          <button
            onClick={handleCallMo}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '12px',
              background: '#2b6cb0',
              color: '#ffffff',
              border: 'none',
              fontSize: '0.95rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: '0 4px 10px rgba(43, 108, 176, 0.3)'
            }}
          >
            <PhoneCall size={18} />
            <span>{t.callMo}</span>
          </button>
        </div>
      </div>
    </>
  );
};
