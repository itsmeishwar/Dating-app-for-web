import { useState } from 'react';
import './App.css';
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import AuthScreen from './screens/AuthScreen';
import DiscoveryScreen from './screens/DiscoveryScreen';
import ProfileScreen from './screens/ProfileScreen';
import MessagesScreen from './screens/MessagesScreen';
import FiltersScreen from './screens/FiltersScreen';
import EditProfileScreen from './screens/EditProfileScreen';

export type Screen =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'discovery'
  | 'profile'
  | 'messages'
  | 'filters'
  | 'edit-profile';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  // Navigate between screens
  const navigate = (screen: Screen, data?: any) => {
    if (data) {
      setSelectedProfile(data);
    }
    setCurrentScreen(screen);
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => navigate('onboarding')} />;
      case 'onboarding':
        return <OnboardingScreen onComplete={() => navigate('auth')} />;
      case 'auth':
        return <AuthScreen onLogin={() => navigate('discovery')} />;
      case 'discovery':
        return (
          <DiscoveryScreen
            onNavigate={navigate}
            onProfileClick={(profile) => navigate('profile', profile)}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            profile={selectedProfile}
            onBack={() => navigate('discovery')}
            darkMode={darkMode}
          />
        );
      case 'messages':
        return (
          <MessagesScreen
            onBack={() => navigate('discovery')}
            darkMode={darkMode}
          />
        );
      case 'filters':
        return (
          <FiltersScreen
            onBack={() => navigate('discovery')}
            onApply={() => navigate('discovery')}
            darkMode={darkMode}
          />
        );
      case 'edit-profile':
        return (
          <EditProfileScreen
            onBack={() => navigate('discovery')}
            onSave={() => navigate('discovery')}
            darkMode={darkMode}
          />
        );
      default:
        return <SplashScreen onComplete={() => navigate('onboarding')} />;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      {renderScreen()}
    </div>
  );
}

export default App;
