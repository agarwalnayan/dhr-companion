// Client-side geolocation helper. No maps API, no network calls — just the
// browser Geolocation API plus a haversine distance check against the known
// DHR stops in dhrKnowledge.js.

import { dhrKnowledge } from '../data/dhrKnowledge';

const EARTH_RADIUS_KM = 6371;
const MAX_DHR_DISTANCE_KM = 15;

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function haversineDistanceKm(lat1, lng1, lat2, lng2) {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

/**
 * Finds the closest known DHR stop to a given coordinate.
 * Returns { location, distanceKm } when within the DHR route threshold,
 * or { location: null, distanceKm, outsideRoute: true } when farther than 15 km.
 */
export function findNearestLocation(latitude, longitude, maxDistanceKm = MAX_DHR_DISTANCE_KM) {
  const stopsWithCoordinates = dhrKnowledge.filter((entry) => entry.coordinates);
  if (stopsWithCoordinates.length === 0) return null;

  let nearest = null;
  let nearestDistance = Infinity;

  stopsWithCoordinates.forEach((entry) => {
    const distance = haversineDistanceKm(
      latitude,
      longitude,
      entry.coordinates.lat,
      entry.coordinates.lng
    );
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = entry;
    }
  });

  if (nearestDistance > maxDistanceKm) {
    return { location: null, distanceKm: nearestDistance, outsideRoute: true };
  }

  return { location: nearest, distanceKm: nearestDistance };
}

/**
 * Requests the user's current position. Only ever called after an explicit
 * user tap (never on mount), so permission is only requested on demand.
 */
export function requestGeolocation() {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('unavailable'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position.coords),
      (error) => reject(error),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    );
  });
}