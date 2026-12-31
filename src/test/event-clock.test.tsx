import { describe, expect, it } from 'vitest';
import { canSharePhotos, countdownParts, eventStartTimes } from '@/lib/event-clock';
describe('Wedding countdowns', () => {
  it.each([
    ['mehendi', '2027-03-12T01:00:00Z'],
    ['ceremony', '2027-03-13T19:00:00Z'],
    ['party', '2027-03-14T19:00:00Z'],
  ] as const)('counts down to the correct California start time for %s', (id, utc) => {
    expect(Date.parse(eventStartTimes[id])).toBe(Date.parse(utc));
    expect(countdownParts(eventStartTimes[id], Date.parse(utc) - 90061000)).toEqual({ started: false, days: 1, hours: 1, minutes: 1, seconds: 1 });
  });
  it('stops at zero after the event starts', () => {
    expect(countdownParts(eventStartTimes.mehendi, Date.parse('2027-03-12T02:00:00Z'))).toEqual({ started: true, days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});
describe('Post-event photo sharing', () => {
  it('stays hidden throughout the first event date in California', () => {
    expect(canSharePhotos(Date.parse('2027-03-12T06:59:59Z'))).toBe(false);
  });
  it('appears once March 11 has passed in California', () => {
    expect(canSharePhotos(Date.parse('2027-03-12T07:00:00Z'))).toBe(true);
  });
  it('keeps photo sharing available after the celebrations', () => {
    expect(canSharePhotos(Date.parse('2027-03-15T00:00:00Z'))).toBe(true);
  });
});