import React, { useState, useEffect } from 'react';
import { PatientScreening, LanguageCode } from '../types';
import { TRANSLATIONS } from '../services/translations';
import { LocalEncryptedDatabase } from '../services/db';
import { VoiceEngine } from '../services/voice';
import { ArrowLeft, RefreshCw, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';

interface SavedCasesProps {
  language: LanguageCode;
  onBack: () => void;
  onSelectCase: (caseItem: PatientScreening) => void;
  isOnlineSimulated: boolean;
}

export const SavedCases: React.FC<SavedCasesProps> = ({
  language,
  onBack,
  onSelectCase,
  isOnlineSimulated,
}) => {
  const t = TRANSLATIONS[language];
  const [cases, setCases] = useState<PatientScreening[]>([]);

  useEffect(() => {
    setCases(LocalEncryptedDatabase.getAllCases());
  }, []);

  const handleSyncAll = () => {
    if (!isOnlineSimulated) {
      alert('Please switch "Simulate Internet Connection" toggle ON to sync cases to Medical Officer.');
      return;
    }
    const syncedCount = LocalEncryptedDatabase.syncAllPending();
    setCases(LocalEncryptedDatabase.getAllCases());
    VoiceEngine.speakText(`Synced ${syncedCount} cases to Medical Officer.`, language);
  };

  return (
    <>
      <div className="app-header">
        <div className="nav-back-bar" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>{t.savedCases}</span>
        </div>
      </div>

      <div className="view-content">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#4a5568' }}>
            {t.savedCasesTitle}
          </span>
          <button
            onClick={handleSyncAll}
            style={{
              background: isOnlineSimulated ? '#e3f2fd' : '#edf2f7',
              border: '1px solid #90cdf4',
              color: '#1e88e5',
              padding: '6px 10px',
              borderRadius: '16px',
              fontSize: '0.75rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={14} />
            {t.syncAllPending}
          </button>
        </div>

        {cases.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px', color: '#a0aec0' }}>
            <ShieldAlert size={40} style={{ margin: '0 auto 8px auto' }} />
            <p>{t.noSavedCases}</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {cases.map((item) => {
              const isSynced = item.syncStatus === 'SYNCED_TO_MO' || isOnlineSimulated;
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectCase(item)}
                  style={{
                    background: '#ffffff',
                    borderRadius: '12px',
                    padding: '12px 14px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <strong style={{ fontSize: '0.95rem', color: '#1a202c' }}>{item.patientName}</strong>
                      <span style={{ fontSize: '0.75rem', color: '#718096', marginLeft: 8 }}>({item.id})</span>
                    </div>

                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '10px',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        color: '#fff',
                        background:
                          item.riskLevel === 'RED'
                            ? '#e53935'
                            : item.riskLevel === 'YELLOW'
                            ? '#fbc02d'
                            : '#43a047'
                      }}
                    >
                      {item.riskLevel}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.8rem', color: '#4a5568' }}>
                    BP: <strong>{item.systolicBP}/{item.diastolicBP} mmHg</strong> | Hb: <strong>{item.hemoglobin} g/dL</strong> | GA: <strong>{item.gestationalWeeks}w</strong>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#a0aec0' }}>{item.timestamp}</span>

                    <span className={`sync-status-badge ${isSynced ? 'SYNCED_TO_MO' : 'READY_TO_SYNC'}`}>
                      {isSynced ? (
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
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};
