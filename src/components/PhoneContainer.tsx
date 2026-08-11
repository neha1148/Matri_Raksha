import React from 'react';
import { Smartphone, Maximize2, Minimize2 } from 'lucide-react';

interface PhoneContainerProps {
  children: React.ReactNode;
  isFullScreen: boolean;
  onToggleFullScreen: () => void;
}

export const PhoneContainer: React.FC<PhoneContainerProps> = ({
  children,
  isFullScreen,
  onToggleFullScreen,
}) => {
  return (
    <div className="app-container">
      {/* Outer controls toolbar */}
      <div className="top-controls">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Smartphone size={18} />
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Mobile Prototype View</span>
        </div>
        <button
          onClick={onToggleFullScreen}
          style={{
            background: 'rgba(255,255,255,0.2)',
            border: 'none',
            color: '#fff',
            padding: '6px 12px',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.8rem',
            fontWeight: 600
          }}
        >
          {isFullScreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          {isFullScreen ? 'Device Frame' : 'Full Screen'}
        </button>
      </div>

      {/* Main phone frame */}
      <div className={`phone-frame ${isFullScreen ? 'full-screen' : ''}`}>
        {/* Smartphone top status bar */}
        <div className="phone-notch">
          <span>11:38</span>
          <div className="notch-pill"></div>
          <span>📶 100%</span>
        </div>

        {children}
      </div>
    </div>
  );
};
