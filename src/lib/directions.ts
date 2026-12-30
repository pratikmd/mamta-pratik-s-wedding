export function directionsUrl(destination: string, origin: string): string {
  const params = new URLSearchParams({ api: '1', destination: destination.trim(), travelmode: 'driving' });
  if (origin.trim()) params.set('origin', origin.trim());
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
