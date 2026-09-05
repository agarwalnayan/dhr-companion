import { Compass, MessageCircleQuestion, Route, Sparkles, WifiOff } from 'lucide-react';
import DemoJourneyPanel from '../components/DemoJourneyPanel';

const DISCOVERY_TOPICS = [
  { title: 'Batasia Loop', question: 'Why does the train loop here?' },
  { title: 'Ghum', question: 'Why is Ghum important?' },
  { title: 'Z-Reverses', question: 'What are Z-reverses?' },
  { title: 'B-Class Steam', question: 'Tell me about the B-Class steam locomotive.' },
  { title: 'UNESCO 1999', question: 'Why is DHR UNESCO heritage?' },
];

function Home({
  onExploreJourney,
  onAskDHR,
  onAskAbout,
  currentLocation,
  locationSource,
  geoState,
  onSelectDemo,
  onUseLocation,
  aiAvailable,
  t,
}) {
  return (
    <div className="page home-page">
      <section className="hero-card">
        <div className="hero-top-row">
          <img src="/icons/icon.svg" alt="" className="hero-logo" />
          <div>
            <h1 className="hero-title">{t('appName')}</h1>
            <p className="hero-subtitle">{t('tagline')}</p>
          </div>
        </div>

        <div className="hero-badge-row">
          <span className="hero-badge">
            <WifiOff size={14} aria-hidden="true" />
            {t('offlineReady')}
          </span>
          <span className="hero-badge">
            <Sparkles size={14} aria-hidden="true" />
            {aiAvailable ? t('onDeviceAI') : t('localMode')}
          </span>
        </div>

        <p className="hero-tagline">&ldquo;Discover the railway beyond the signal.&rdquo;</p>
      </section>

      <section className="journey-stat-card" aria-label="Journey overview">
        <div className="journey-stat-route">
          <span>Siliguri</span>
          <Route size={18} aria-hidden="true" />
          <span>Darjeeling</span>
        </div>
        <div className="journey-stat-grid">
          <div className="journey-stat">
            <span className="journey-stat-value">88 km</span>
            <span className="journey-stat-label">Distance</span>
          </div>
          <div className="journey-stat">
            <span className="journey-stat-value">2 ft</span>
            <span className="journey-stat-label">Gauge</span>
          </div>
          <div className="journey-stat">
            <span className="journey-stat-value">1881</span>
            <span className="journey-stat-label">Since</span>
          </div>
        </div>
      </section>

      <DemoJourneyPanel
        currentLocation={currentLocation}
        locationSource={locationSource}
        geoState={geoState}
        onSelectDemo={onSelectDemo}
        onUseLocation={onUseLocation}
        onAskAbout={onAskAbout}
        t={t}
      />

      <div className="home-actions">
        <button type="button" className="btn btn-primary" onClick={onExploreJourney}>
          <Compass size={20} aria-hidden="true" />
          {t('exploreJourney')}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onAskDHR}>
          <MessageCircleQuestion size={20} aria-hidden="true" />
          {t('askDHR')}
        </button>
      </div>

      <section className="discovery-section">
        <h2 className="section-heading">{t('quickDiscoveries')}</h2>
        <div className="discovery-grid">
          {DISCOVERY_TOPICS.map((topic) => (
            <button
              key={topic.title}
              type="button"
              className="discovery-chip"
              onClick={() => onAskAbout(topic.question)}
            >
              {topic.title}
            </button>
          ))}
        </div>
      </section>

      <section className="offline-banner">
        <WifiOff size={16} aria-hidden="true" />
        <p>Works offline after the first load &mdash; no signal needed in the hills.</p>
      </section>
    </div>
  );
}

export default Home;