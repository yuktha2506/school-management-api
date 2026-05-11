const EARTH_RADIUS_KM = 6371;

function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

function calculateDistanceKm(originLatitude, originLongitude, targetLatitude, targetLongitude) {
  const latDistance = toRadians(targetLatitude - originLatitude);
  const lonDistance = toRadians(targetLongitude - originLongitude);

  const a =
    Math.sin(latDistance / 2) * Math.sin(latDistance / 2) +
    Math.cos(toRadians(originLatitude)) *
      Math.cos(toRadians(targetLatitude)) *
      Math.sin(lonDistance / 2) *
      Math.sin(lonDistance / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

module.exports = { calculateDistanceKm };
