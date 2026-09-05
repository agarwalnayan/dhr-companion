import { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, MessageCircleQuestion, Navigation2 } from 'lucide-react';
import { journeyRoute } from '../data/dhrKnowledge';

function Journey({ onAskAbout, currentLocationId, locationSource, t }) {
  const [expandedId, setExpandedId] = useState(currentLocationId);

  const toggleStop = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <div className="page journey-page">
      <div className="page-heading">
        <h1>{t('journeyExplorer')}</h1>
        <p>{t('journeyIntro')}</p>
      </div>

      <ol className="timeline">
        {journeyRoute.map((stop, index) => {
          const isExpanded = expandedId === stop.id;
          const isCurrent = currentLocationId === stop.id;
          const suggestedQuestion = stop.suggestedQuestion || `Tell me about ${stop.title}`;

          return (
            <li key={stop.id} className="timeline-item">
              <div className="timeline-marker">
                <span className={`timeline-dot ${isCurrent ? 'is-current' : ''}`}>
                  {isCurrent ? <Navigation2 size={14} aria-hidden="true" /> : index + 1}
                </span>
                {index < journeyRoute.length - 1 && (
                  <span className="timeline-line" aria-hidden="true" />
                )}
              </div>

              <div className="timeline-content">
                <button
                  type="button"
                  className={`timeline-header ${isCurrent ? 'is-current' : ''}`}
                  onClick={() => toggleStop(stop.id)}
                  aria-expanded={isExpanded}
                >
                  <span className="timeline-header-text">
                    <span className="timeline-category">
                      <MapPin size={14} aria-hidden="true" />
                      {stop.category}
                      {stop.elevation && (
                        <span className="timeline-elevation">{stop.elevation}</span>
                      )}
                    </span>
                    <span className="timeline-title">
                      {stop.title}
                      {isCurrent && (
                        <span className="timeline-current-tag">
                          {locationSource === 'geo' ? t('nearYou') : t('demoShort')}
                        </span>
                      )}
                    </span>
                  </span>
                  {isExpanded ? (
                    <ChevronUp size={20} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={20} aria-hidden="true" />
                  )}
                </button>

                {isExpanded && (
                  <div className="timeline-details">
                    <p className="timeline-description">{stop.description}</p>
                    <ul className="fact-list">
                      {stop.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => onAskAbout(suggestedQuestion)}
                    >
                      <MessageCircleQuestion size={18} aria-hidden="true" />
                      {t('askAboutThis')}
                    </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default Journey;