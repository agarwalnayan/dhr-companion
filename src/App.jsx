import { useState } from 'react';
import Navigation from './components/Navigation';
import OfflineIndicator from './components/OfflineIndicator';
import LanguageSwitcher from './components/LanguageSwitcher';
import Home from './pages/Home';
import Journey from './pages/Journey';
import AskDHR from './pages/AskDHR';
import { getKnowledgeById } from './data/dhrKnowledge';
import { translate } from './data/translations';
import { findNearestLocation, requestGeolocation } from './services/geolocation';

function App() {
  const [page, setPage] = useState('home');
  const [prefillQuestion, setPrefillQuestion] = useState('');
  const [language, setLanguage] = useState('en');
  const [currentLocationId, setCurrentLocationId] = useState(null);
  const [locationSource, setLocationSource] = useState(null);
  const [geoState, setGeoState] = useState('idle');
  const aiAvailable = false;

  const t = (key) => translate(language, key);
  const currentLocation = currentLocationId ? getKnowledgeById(currentLocationId) : null;

  const goToAsk = (question) => {
    setPrefillQuestion(question);
    setPage('ask');
  };

  const selectDemoLocation = (id) => {
    setCurrentLocationId(id);
    setLocationSource('demo');
    setGeoState('idle');
  };

  const useMyLocation = () => {
    setGeoState('loading');
    requestGeolocation()
      .then((coords) => {
        const nearest = findNearestLocation(coords.latitude, coords.longitude);
        if (nearest?.outsideRoute) {
          setCurrentLocationId(null);
          setLocationSource('geo');
          setGeoState('outside-route');
        } else if (nearest?.location) {
          setCurrentLocationId(nearest.location.id);
          setLocationSource('geo');
          setGeoState('idle');
        } else {
          setGeoState('unavailable');
        }
      })
      .catch((error) => {
        if (error && error.code === 1) {
          setGeoState('denied');
        } else {
          setGeoState('unavailable');
        }
      });
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <span className="app-header-title">{t('appName')}</span>
          <div className="app-header-controls">
            <LanguageSwitcher language={language} onChange={setLanguage} />
            <OfflineIndicator />
          </div>
        </div>
      </header>

      <main className="app-main">
        {page === 'home' && (
          <Home
            onExploreJourney={() => setPage('journey')}
            onAskDHR={() => setPage('ask')}
            onAskAbout={goToAsk}
            currentLocation={currentLocation}
            locationSource={locationSource}
            geoState={geoState}
            onSelectDemo={selectDemoLocation}
            onUseLocation={useMyLocation}
            aiAvailable={aiAvailable}
            t={t}
          />
        )}
        {page === 'journey' && (
          <Journey
            onAskAbout={goToAsk}
            currentLocationId={currentLocationId}
            locationSource={locationSource}
          />
        )}
        {page === 'ask' && (
          <AskDHR
            prefillQuestion={prefillQuestion}
            onPrefillConsumed={() => setPrefillQuestion('')}
            currentLocation={currentLocation}
            locationSource={locationSource}
            t={t}
          />
        )}
      </main>

      <Navigation currentPage={page} onNavigate={setPage} t={t} />
    </div>
  );
}

export default App;