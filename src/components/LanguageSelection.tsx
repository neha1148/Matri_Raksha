import React from 'react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../services/translations';
import { Globe, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LanguageSelectionProps {
  selectedLanguage: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  onNext: () => void;
}

export const LanguageSelection: React.FC<LanguageSelectionProps> = ({
  selectedLanguage,
  onSelectLanguage,
  onNext,
}) => {
  const t = TRANSLATIONS[selectedLanguage];

  const languages: { code: LanguageCode; label: string; subLabel: string }[] = [
    { code: 'en', label: '[EN] English', subLabel: 'English' },
    { code: 'hi', label: '[HI] हिंदी', subLabel: 'Hindi' },
    { code: 'mr', label: '[MR] मराठी', subLabel: 'Marathi' },
    { code: 'te', label: '[TE] తెలుగు', subLabel: 'Telugu' },
  ];

  return (
    <div className="view-content" style={{ justifyContent: 'center' }}>
      <div className="lang-card">
        <div style={{ textAlign: 'center', marginBottom: '8px' }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: '#ebf8ff',
              color: '#1e88e5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px auto'
            }}
          >
            <Globe size={28} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a202c' }}>
            {t.selectLanguage}
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>
            {t.selectLanguageSubtitle}
          </p>
        </div>

        <div className="lang-grid">
          {languages.map((item) => {
            const isSelected = selectedLanguage === item.code;
            return (
              <button
                key={item.code}
                className={`lang-option-btn ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectLanguage(item.code)}
              >
                <div>
                  <span style={{ fontSize: '1.05rem', fontWeight: 700 }}>{item.label}</span>
                </div>
                {isSelected && <CheckCircle2 size={20} color="#1e88e5" />}
              </button>
            );
          })}
        </div>

        <button
          onClick={onNext}
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #1e88e5, #1565c0)',
            color: '#fff',
            border: 'none',
            fontSize: '1.1rem',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '8px',
            boxShadow: '0 4px 12px rgba(30, 136, 229, 0.3)'
          }}
        >
          <span>{t.next}</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};
