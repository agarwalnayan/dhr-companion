import { LocateFixed, MapPin, Navigation2 } from 'lucide-react';
import { journeyRoute } from '../data/dhrKnowledge';

function DemoJourneyPanel({
  currentLocation,
  locationSource,
  geoState,
  onSelectDemo,
  onUseLocation,
  onAskAbout,
  t,
}) {
  const suggestedQuestion = currentLocation
    ? currentLocation.suggestedQuestion || `Tell me about ${currentLocation.title}`
    : null;

  return (
    <section className="location-panel" aria-label={t('yourJourney')}>
      <h2 className="section-heading">{t('yourJourney')}</h2>

      {currentLocation ? (
        <div className="location-current">
          <div className="location-current-header">
            {locationSource === 'geo' ? (
              <Navigation2 size={18} aria-hidden="true" />
            ) : (
              <MapPin size={18} aria-hidden="true" />
            )}
            <span>
             {locationSource === 'geo' ? `${t('nearYou')} ` : `${t('demoJourney')} \u00b7 `}
              {currentLocation.title}
            </span>
          </div>
          <p className="location-current-description">{currentLocation.description}</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onAskAbout(suggestedQuestion)}
          >
            {suggestedQuestion}
          </button>
        </div>
      ) : geoState === 'outside-route' ? null : (
        <p className="location-empty">{t('noLocationSet')}</p>
      )}

      {geoState === 'loading' && <p className="location-status">{t('locationLoading')}</p>}
      {geoState === 'denied' && <p className="location-status">{t('locationDenied')}</p>}
      {geoState === 'unavailable' && <p className="location-status">{t('locationUnavailable')}</p>}
      {geoState === 'outside-route' && <p className="location-status">{t('notOnRoute')}</p>}

      <div className="demo-chip-row">
        <span className="demo-chip-label">{t('demoJourney')}</span>
        <div className="demo-chip-scroll">
          {journeyRoute.map((stop) => (
            <button
              key={stop.id}
              type="button"
              className={`demo-chip ${
                currentLocation?.id === stop.id && locationSource === 'demo' ? 'is-active' : ''
              }`}
              onClick={() => onSelectDemo(stop.id)}
            >
              {stop.title}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="btn btn-secondary" onClick={onUseLocation}>
        <LocateFixed size={18} aria-hidden="true" />
        {t('useMyLocation')}
      </button>
    </section>
  );
}

export default DemoJourneyPanel;