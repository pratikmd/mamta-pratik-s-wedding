import { describe, expect, it } from 'vitest';
import { directionsUrl } from '@/lib/directions';
describe('Wedding directions', () => {
  it('routes from a typed address to the selected event', () => {
    const url = new URL(directionsUrl('1520 De Anza Way, San Jose', '  1 Main Street, San Jose  '));
    expect(url.searchParams.get('origin')).toBe('1 Main Street, San Jose');
    expect(url.searchParams.get('destination')).toBe('1520 De Anza Way, San Jose');
    expect(url.searchParams.get('travelmode')).toBe('driving');
  });
  it('routes from permitted location coordinates', () => {
    const url = new URL(directionsUrl('Mohi Ranch, Morgan Hill', '37.3,-121.9'));
    expect(url.searchParams.get('origin')).toBe('37.3,-121.9');
    expect(url.searchParams.get('destination')).toBe('Mohi Ranch, Morgan Hill');
  });
  it('allows maps to choose a starting point when none is provided', () => {
    const url = new URL(directionsUrl('1500 Elnora Ct, Los Altos', ''));
    expect(url.searchParams.has('origin')).toBe(false);
    expect(url.searchParams.get('destination')).toBe('1500 Elnora Ct, Los Altos');
  });
});
