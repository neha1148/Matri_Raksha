import React, { useState } from 'react';
import { ViewState, LanguageCode } from '../types';
import { TRANSLATIONS } from '../services/translations';
import { VoiceEngine } from '../services/voice';
import {
  Stethoscope,
  FolderOpen,
  PlusCircle,
  Ambulance,
  Mic,
  Volume2,
  Wifi,
  WifiOff,
  Globe
} from 'lucide-react';

interface DashboardProps {
  language: LanguageCode;
  onNavigate: (view: ViewState) => void;
  onLanguageChange: (lang: LanguageCode) => void;
  isOnlineSimulated: boolean;
  onToggleOnline: () => void;
  listeningText: string;
  setListeningText: (text: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  language,
  onNavigate,
  onLanguageChange,
  isOnlineSimulated,
  onToggleOnline,
  listeningText,
  setListeningText,
}) => {
  const t = TRANSLATIONS[language];
  const [isListening, setIsListening] = useState(false);
  const [voiceIncidentCard, setVoiceIncidentCard] = useState<{ topic: string; guidanceText: string } | null>(null);

  const handleMicClick = () => {
    if (isListening) {
      VoiceEngine.stopListening();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setListeningText(t.listeningActive);

    VoiceEngine.startListening(
      language,
      (spokenText) => {
        setListeningText(`Spoken: "${spokenText}"`);
        setIsListening(false);

        // Evaluate spoken input & trigger spoken emergency voice output
        const guidance = VoiceEngine.speakIncidentGuidance(spokenText, language);
        setVoiceIncidentCard(guidance);
      },
      (err) => {
        console.warn('STT Notice:', err);
        setListeningText(err);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      },
      (interimText) => {
        setListeningText(`Listening: "${interimText}"...`);
      }
    );
  };

  const handleSpeakerClick = () => {
    const summary = `${t.appTitle}. ${t.subTitle}. Select from four main actions: New Screening, Saved Cases, Maternal First-Aid, or Emergency Dispatch.`;
    VoiceEngine.speakText(summary, language);
  };

  return (
    <>
      {/* Header matching image_5.png */}
      <div className="app-header">
        <div className="offline-status-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: isOnlineSimulated ? '#2196f3' : '#4ea832',
                display: 'inline-block'
              }}
            ></span>
            <span>{isOnlineSimulated ? t.onlineConnected : t.offlineModeOn}</span>
          </div>
          <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>
            {isOnlineSimulated ? <Wifi size={14} /> : <WifiOff size={14} />}
          </span>
        </div>

        <div className="hackathon-logo">
          <div className="hackathon-logo-icon">SDG</div>
          <div>
            <div className="hackathon-title">{t.hackathonTag}</div>
            <div style={{ fontSize: '0.65rem', color: '#718096' }}>{t.hackathonSub}</div>
          </div>
        </div>

        <h1 className="app-main-title">{t.appTitle}</h1>
        <div className="app-main-subtitle">{t.subTitle}</div>
      </div>

      {/* Viewport: 4-Button Menu */}
      <div className="view-content">
        {/* Voice Incident Guidance Audio Card */}
        {voiceIncidentCard && (
          <div
            style={{
              background: 'linear-gradient(135deg, #1e3a8a 0%, #0d9488 100%)',
              color: '#ffffff',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              boxShadow: '0 4px 12px rgba(13, 148, 136, 0.25)',
              border: '1px solid #2dd4bf'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Volume2 size={20} color="#5eead4" />
                <strong style={{ fontSize: '0.95rem' }}>{voiceIncidentCard.topic}</strong>
              </div>
              <button
                onClick={() => setVoiceIncidentCard(null)}
                style={{ background: 'transparent', border: 'none', color: '#99f6e4', cursor: 'pointer', fontWeight: 700 }}
              >
                ✕
              </button>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.95, lineHeight: 1.4, margin: 0 }}>
              {voiceIncidentCard.guidanceText}
            </p>
            <button
              onClick={() => VoiceEngine.speakText(voiceIncidentCard.guidanceText, language)}
              style={{
                alignSelf: 'flex-start',
                background: '#ffffff',
                color: '#0f766e',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '16px',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '4px'
              }}
            >
              <Volume2 size={14} /> Replay Spoken Protocol
            </button>
          </div>
        )}

        <div className="dashboard-grid">
          {/* Button 1 (Red): New Screening */}
          <button
            className="dash-btn dash-btn-red"
            onClick={() => onNavigate('NEW_SCREENING')}
          >
            <div className="dash-btn-icon-box">
              <Stethoscope size={26} color="#fff" />
            </div>
            <span>{t.newScreening}</span>
          </button>

          {/* Button 2 (Blue): Saved Cases */}
          <button
            className="dash-btn dash-btn-blue"
            onClick={() => onNavigate('SAVED_CASES')}
          >
            <div className="dash-btn-icon-box">
              <FolderOpen size={26} color="#fff" />
            </div>
            <span>{t.savedCases}</span>
          </button>

          {/* Button 3 (Green): Maternal First-Aid */}
          <button
            className="dash-btn dash-btn-green"
            onClick={() => onNavigate('FIRST_AID')}
          >
            <div className="dash-btn-icon-box">
              <PlusCircle size={26} color="#fff" />
            </div>
            <span>{t.maternalFirstAid}</span>
          </button>

          {/* Button 4 (Yellow): Emergency Dispatch */}
          <button
            className="dash-btn dash-btn-yellow"
            onClick={() => onNavigate('EMERGENCY_DISPATCH')}
          >
            <div className="dash-btn-icon-box">
              <Ambulance size={26} color="#212121" />
            </div>
            <span>{t.emergencyDispatch}</span>
          </button>
        </div>

        {/* Informational badge */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            padding: '12px',
            border: '1px solid #e2e8f0',
            fontSize: '0.8rem',
            color: '#4a5568',
            lineHeight: 1.4,
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}
        >
          <strong style={{ color: '#1a202c' }}>{t.tapToSpeak}</strong>
          <span>• [EN] English | [HI] हिंदी | [MR] मराठी | [TE] తెలుగు</span>
          <span>• Status: <strong>{t.offlineFirst}</strong></span>
        </div>
      </div>

      {/* Bottom Voice & Network Dock matching design image_5.png */}
      <div className="bottom-dock">
        <div className="voice-controls">
          <button
            className={`mic-btn ${isListening ? 'listening' : ''}`}
            onClick={handleMicClick}
            title="Tap to Speak Symptoms"
          >
            <Mic size={28} />
          </button>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div className="listening-bar">
              {listeningText || `${t.listening}`}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={14} color="#718096" />
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#2b6cb0',
                  cursor: 'pointer'
                }}
              >
                <option value="en">[EN] English</option>
                <option value="hi">[HI] हिंदी</option>
                <option value="mr">[MR] मराठी</option>
                <option value="te">[TE] తెలుగు</option>
              </select>
            </div>
          </div>

          <button
            className="speaker-btn"
            onClick={handleSpeakerClick}
            title="Read Dashboard Context"
          >
            <Volume2 size={24} />
          </button>
        </div>

        {/* Network sync simulator toggle */}
        <div className="network-toggle-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {isOnlineSimulated ? <Wifi size={16} color="#1e88e5" /> : <WifiOff size={16} color="#43a047" />}
            <span>{t.simulateInternet}</span>
          </div>
          <input
            type="checkbox"
            checked={isOnlineSimulated}
            onChange={onToggleOnline}
            style={{ width: 18, height: 18, cursor: 'pointer' }}
          />
        </div>
      </div>
    </>
  );
};
