import { z } from 'zod';

export const emailSchema = z.string().trim().toLowerCase().max(254).email('Please enter a valid email address.');
export const invitationSchema = z.object({
  events: z.array(z.object({
    id: z.enum(['mehendi', 'ceremony', 'party']),
    title: z.string(), description: z.string(),
    date: z.string().nullable(), time: z.string().nullable(),
    venue: z.string().nullable(), address: z.string().nullable(), dressCode: z.string().nullable(),
  })).max(3),
});
export type Invitation = z.infer<typeof invitationSchema>;
export type WeddingEvent = Invitation['events'][number];
export function parseInvitation(value: unknown): Invitation | null {
  if (value === null) return null;
  return invitationSchema.parse(value);
}
export const previewInvitation: Invitation = { events: [
  {id:'mehendi',title:'Mehendi',description:'A little colour, a little music, and a whole lot of love. Let the celebrations begin.',date:null,time:null,venue:null,address:null,dressCode:null},
  {id:'ceremony',title:'Ceremony',description:'Together with our families, join us as we begin our forever.',date:null,time:null,venue:null,address:null,dressCode:null},
  {id:'party',title:'Party',description:'An evening of dinner, dancing, and memories we will keep for a lifetime.',date:null,time:null,venue:null,address:null,dressCode:null},
] };
