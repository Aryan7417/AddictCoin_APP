export type LatLng = { latitude: number; longitude: number };

const R = 6371000;
const rad = (d: number) => (d * Math.PI) / 180;


export function distanceM(a: LatLng, b: LatLng) {
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}


export function randomDestination(origin: LatLng, meters: number): LatLng {
  const bearing = Math.random() * 2 * Math.PI;
  const d = meters / R;
  const lat1 = rad(origin.latitude);
  const lon1 = rad(origin.longitude);
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(bearing));
  const lon2 =
    lon1 +
    Math.atan2(Math.sin(bearing) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
  return { latitude: (lat2 * 180) / Math.PI, longitude: (lon2 * 180) / Math.PI };
}