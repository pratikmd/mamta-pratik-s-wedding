import type { WeddingEvent } from './invitation';

// These March 2027 dates fall after California's daylight-saving change.
export const eventStartTimes: Record<WeddingEvent['id'], string> = {
  mehendi: '2027-03-11T18:00:00-07:00',
  ceremony: '2027-03-13T12:00:00-07:00',
  party: '2027-03-14T12:00:00-07:00',
};
export const photoSharingStartsAt = Date.parse('2027-03-12T00:00:00-07:00');

export function countdownParts(start: string, now: number) {
  const seconds = Math.max(0, Math.ceil((Date.parse(start) - now) / 1000));
  return { started: seconds === 0, days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
}
export function canSharePhotos(now: number) {
  return now >= photoSharingStartsAt;
}