import React, { useState } from 'react';
import { LanguageCode } from '../types';
import { FIRST_AID_TOPICS, TRANSLATIONS } from '../services/translations';
import { VoiceEngine } from '../services/voice';
import { ArrowLeft, Volume2, ChevronDown, ChevronUp } from 'lucide-react';

interface MaternalFirstAidProps {
  language: LanguageCode;
  onBack: () => void;
}

export const MaternalFirstAid: React.FC<MaternalFirstAidProps> = ({ language, onBack }) => {
  const t = TRANSLATIONS[language];
  const [expandedTopicId, setExpandedTopicId] = useState<string>('eclampsia');

  const handleSpeakStep = (stepText: string) => {
    VoiceEngine.speakText(stepText, language);
  };

  const getIllustration = (type: string) => {
    switch (type) {
      case 'left_side':
        return (
          <svg width="70" height="50" viewBox="0 0 100 60" fill="none" stroke="#2b6cb0" strokeWidth="2">
            {/* Left lateral position line drawing */}
            <path d="M15 45 Q 25 30 50 32 T 85 45" />
            <circle cx="25" cy="24" r="7" />
            <path d="M38 34 Q 50 20 62 34" stroke="#e53935" strokeWidth="2.5" />
            <path d="M70 45 L 85 45" />
          </svg>
        );
      case 'airway':
        return (
          <svg width="70" height="50" viewBox="0 0 100 60" fill="none" stroke="#43a047" strokeWidth="2">
            {/* Airway head tilt diagram */}
            <circle cx="35" cy="25" r="12" />
            <path d="M47 28 Q 65 28 78 40" strokeWidth="2.5" />
            <path d="M35 37 C 35 48, 50 50, 60 50" />
            <path d="M52 28 H 68" strokeDasharray="3 2" />
          </svg>
        );
      case 'labor':
        return (
          <svg width="70" height="50" viewBox="0 0 100 60" fill="none" stroke="#8e24aa" strokeWidth="2">
            {/* Fetal & Uterine monitoring line drawing */}
            <ellipse cx="50" cy="30" rx="22" ry="18" strokeDasharray="4 2" />
            <circle cx="48" cy="28" r="9" stroke="#1e88e5" strokeWidth="2" />
            <path d="M43 28 Q 48 22 53 28" />
          </svg>
        );
      case 'movements':
        return (
          <svg width="70" height="50" viewBox="0 0 100 60" fill="none" stroke="#f57c00" strokeWidth="2">
            {/* Fetal movement/belly touch diagram */}
            <circle cx="50" cy="30" r="18" />
            <path d="M32 30 Q 50 12 68 30" stroke="#fbc02d" strokeWidth="2.5" />
            <circle cx="50" cy="30" r="6" stroke="#e53935" />
          </svg>
        );
      case 'position':
      default:
        return (
          <svg width="70" height="50" viewBox="0 0 100 60" fill="none" stroke="#718096" strokeWidth="2">
            {/* Safe surface lie down diagram */}
            <line x1="10" y1="48" x2="90" y2="48" strokeWidth="3" />
            <circle cx="25" cy="30" r="8" />
            <path d="M33 34 L 80 40" />
          </svg>
        );
    }
  };

  return (
    <>
      <div className="app-header">
        <div className="nav-back-bar" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>{t.firstAidTitle}</span>
        </div>
      </div>

      <div className="view-content" style={{ gap: '10px' }}>
        {FIRST_AID_TOPICS.map((topic) => {
          const isExpanded = expandedTopicId === topic.id;
          const titleText = topic.title[language] || topic.title.en;

          return (
            <div
              key={topic.id}
              style={{
                background: '#ffffff',
                borderRadius: '12px',
                border: '1px solid #cbd5e0',
                overflow: 'hidden',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
              }}
            >
              {/* Accordion Dropdown Header */}
              <div
                onClick={() => setExpandedTopicId(isExpanded ? '' : topic.id)}
                style={{
                  padding: '14px 16px',
                  background: isExpanded ? '#ebf8ff' : '#f7fafc',
                  borderBottom: isExpanded ? '1px solid #90cdf4' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  color: isExpanded ? '#2b6cb0' : '#2d3748'
                }}
              >
                <span>{titleText}</span>
                {isExpanded ? <ChevronUp size={20} color="#2b6cb0" /> : <ChevronDown size={20} color="#718096" />}
              </div>

              {/* Accordion Body Steps */}
              {isExpanded && (
                <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {/* Play complete topic voice guide button */}
                  <button
                    onClick={() => {
                      const fullProtocolText = `${titleText}. Emergency Protocol: ${topic.steps
                        .map((s) => `${s.stepNumber}. ${s.text[language] || s.text.en}`)
                        .join('. ')}`;
                      VoiceEngine.speakText(fullProtocolText, language);
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #1e88e5 0%, #0d9488 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      marginBottom: '4px'
                    }}
                  >
                    <Volume2 size={16} /> Play Complete Protocol Audio ({language.toUpperCase()})
                  </button>

                  {topic.steps.map((step) => {
                    const stepText = step.text[language] || step.text.en;
                    return (
                      <div
                        key={step.stepNumber}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '10px',
                          borderRadius: '8px',
                          background: '#ffffff',
                          border: '1px solid #e2e8f0',
                          gap: '10px'
                        }}
                      >
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#1a202c', lineHeight: 1.35 }}>
                            {step.stepNumber}. {stepText}
                          </div>
                          <button
                            onClick={() => handleSpeakStep(stepText)}
                            style={{
                              alignSelf: 'flex-start',
                              background: '#edf2f7',
                              border: 'none',
                              padding: '4px 8px',
                              borderRadius: '12px',
                              fontSize: '0.75rem',
                              color: '#2b6cb0',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              marginTop: '2px'
                            }}
                            title="Play Voice Guidance"
                          >
                            <Volume2 size={14} /> Listen
                          </button>
                        </div>

                        {/* Right Line Drawing Illustration */}
                        <div
                          style={{
                            width: 70,
                            height: 50,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#f8fafc',
                            borderRadius: '6px',
                            border: '1px solid #e2e8f0',
                            flexShrink: 0
                          }}
                        >
                          {getIllustration(step.illustrationType)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

