import { useState, useEffect } from 'react';
import { ViewState, LanguageCode, PatientScreening } from './types';
import { PhoneContainer } from './components/PhoneContainer';
import { LanguageSelection } from './components/LanguageSelection';
import { Dashboard } from './components/Dashboard';
import { NewScreeningForm } from './components/NewScreeningForm';
import { RiskResult } from './components/RiskResult';
import { SavedCases } from './components/SavedCases';
import { MaternalFirstAid } from './components/MaternalFirstAid';
import { EmergencyDispatch } from './components/EmergencyDispatch';
import { LocalEncryptedDatabase } from './services/db';

export function App() {
  const [currentView, setCurrentView] = useState<ViewState>('LANGUAGE_SELECT');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isOnlineSimulated, setIsOnlineSimulated] = useState(false);
  const [listeningText, setListeningText] = useState('');
  const [activeScreening, setActiveScreening] = useState<PatientScreening | null>(null);

  // Initialize with preloaded high-risk case if available
  useEffect(() => {
    const cases = LocalEncryptedDatabase.getAllCases();
    const redCase = cases.find((c) => c.riskLevel === 'RED') || cases[0];
    if (redCase) {
      setActiveScreening(redCase);
    }
  }, []);

  const handleScreeningComplete = (result: PatientScreening) => {
    setActiveScreening(result);
    setCurrentView('RISK_RESULT');
  };

  const renderView = () => {
    switch (currentView) {
      case 'LANGUAGE_SELECT':
        return (
          <LanguageSelection
            selectedLanguage={language}
            onSelectLanguage={setLanguage}
            onNext={() => setCurrentView('DASHBOARD')}
          />
        );

      case 'DASHBOARD':
        return (
          <Dashboard
            language={language}
            onNavigate={(view) => setCurrentView(view)}
            onLanguageChange={setLanguage}
            isOnlineSimulated={isOnlineSimulated}
            onToggleOnline={() => setIsOnlineSimulated(!isOnlineSimulated)}
            listeningText={listeningText}
            setListeningText={setListeningText}
          />
        );

      case 'NEW_SCREENING':
        return (
          <NewScreeningForm
            language={language}
            onBack={() => setCurrentView('DASHBOARD')}
            onScreeningComplete={handleScreeningComplete}
          />
        );

      case 'RISK_RESULT':
        if (!activeScreening) {
          return (
            <Dashboard
              language={language}
              onNavigate={(view) => setCurrentView(view)}
              onLanguageChange={setLanguage}
              isOnlineSimulated={isOnlineSimulated}
              onToggleOnline={() => setIsOnlineSimulated(!isOnlineSimulated)}
              listeningText={listeningText}
              setListeningText={setListeningText}
            />
          );
        }
        return (
          <RiskResult
            screening={activeScreening}
            language={language}
            onBack={() => setCurrentView('DASHBOARD')}
            onNavigateToDispatch={() => setCurrentView('EMERGENCY_DISPATCH')}
            isOnlineSimulated={isOnlineSimulated}
          />
        );

      case 'SAVED_CASES':
        return (
          <SavedCases
            language={language}
            onBack={() => setCurrentView('DASHBOARD')}
            onSelectCase={(caseItem) => {
              setActiveScreening(caseItem);
              setCurrentView('RISK_RESULT');
            }}
            isOnlineSimulated={isOnlineSimulated}
          />
        );

      case 'FIRST_AID':
        return (
          <MaternalFirstAid
            language={language}
            onBack={() => setCurrentView('DASHBOARD')}
          />
        );

      case 'EMERGENCY_DISPATCH':
        return (
          <EmergencyDispatch
            language={language}
            onBack={() => setCurrentView('DASHBOARD')}
            selectedPatient={activeScreening}
          />
        );

      default:
        return null;
    }
  };

  return (
    <PhoneContainer
      isFullScreen={isFullScreen}
      onToggleFullScreen={() => setIsFullScreen(!isFullScreen)}
    >
      {renderView()}
    </PhoneContainer>
  );
}

export default App;
