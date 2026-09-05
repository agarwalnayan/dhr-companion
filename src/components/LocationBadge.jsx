import { MapPin, Navigation2 } from 'lucide-react';

function LocationBadge({ location, source, outsideRoute = false, t }) {
  if (outsideRoute) {
    return (
      <div className="location-badge">
        <MapPin size={14} aria-hidden="true" />
        <span>{t ? t('notOnRoute') : 'Outside the DHR route'}</span>
      </div>
    );
  }

  if (!location) return null;

  const Icon = source === 'geo' ? Navigation2 : MapPin;
  const label = source === 'geo' ? `${t ? t('nearYou') : 'Near'} ${location.title}` : `${t ? t('demoJourney') : 'Demo Journey'} \u00b7 ${location.title}`;

  return (
    <div className="location-badge">
      <Icon size={14} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export default LocationBadge;