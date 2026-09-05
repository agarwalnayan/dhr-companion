import { MapPin, Navigation2 } from 'lucide-react';

function LocationBadge({ location, source, outsideRoute = false }) {
  if (outsideRoute) {
    return (
      <div className="location-badge">
        <MapPin size={14} aria-hidden="true" />
        <span>Outside the DHR route</span>
      </div>
    );
  }

  if (!location) return null;

  const Icon = source === 'geo' ? Navigation2 : MapPin;
  const label =
    source === 'geo' ? `Near ${location.title}` : `Demo Journey \u00b7 ${location.title}`;

  return (
    <div className="location-badge">
      <Icon size={14} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export default LocationBadge;