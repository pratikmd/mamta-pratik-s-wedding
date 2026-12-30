import { describe, expect, it } from 'vitest';
import { emailSchema, parseInvitation, previewInvitation } from '@/lib/invitation';

describe('Personal wedding invitations', () => {
  it('normalizes a guest email without changing its identity', () => {
    expect(emailSchema.parse('  Guest@Example.com ')).toBe('guest@example.com');
  });
  it('rejects invalid email input', () => {
    expect(emailSchema.safeParse('not-an-email').success).toBe(false);
  });
  it('shows only the assigned ceremony and does not add other events', () => {
    const ceremony = previewInvitation.events.find(event => event.id === 'ceremony');
    expect(parseInvitation({ events: [ceremony] })?.events.map(event => event.id)).toEqual(['ceremony']);
  });
  it('keeps unknown guests uninvited', () => {
    expect(parseInvitation(null)).toBeNull();
  });
  it('rejects events outside the couple’s three celebrations', () => {
    expect(() => parseInvitation({ events: [{...previewInvitation.events[0], id:'other'}] })).toThrow();
  });
});
