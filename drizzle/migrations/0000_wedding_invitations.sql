CREATE TABLE public.wedding_events (id text PRIMARY KEY, title text NOT NULL, description text NOT NULL, event_date text, event_time text, venue text, address text, dress_code text, sort_order integer NOT NULL DEFAULT 0);
CREATE TABLE public.wedding_guests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text NOT NULL UNIQUE);
CREATE TABLE public.wedding_guest_events (guest_id uuid NOT NULL REFERENCES public.wedding_guests(id) ON DELETE CASCADE, event_id text NOT NULL REFERENCES public.wedding_events(id), PRIMARY KEY(guest_id,event_id));
CREATE INDEX wedding_guest_events_event_idx ON public.wedding_guest_events(event_id);
GRANT ALL ON public.wedding_events, public.wedding_guests, public.wedding_guest_events TO service_role;
REVOKE ALL ON public.wedding_events, public.wedding_guests, public.wedding_guest_events FROM anon, authenticated;
ALTER TABLE public.wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_guest_events ENABLE ROW LEVEL SECURITY;
INSERT INTO public.wedding_events(id,title,description,sort_order) VALUES ('mehendi','Mehendi','A little colour, a little music, and a whole lot of love. Let the celebrations begin.',1),('ceremony','Ceremony','Together with our families, join us as we begin our forever.',2),('party','Party','An evening of dinner, dancing, and memories we will keep for a lifetime.',3);
CREATE FUNCTION public.lookup_wedding_invite(guest_email text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE gid uuid; result jsonb;
BEGIN
IF length(guest_email)>254 OR guest_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN RETURN NULL; END IF;
SELECT id INTO gid FROM public.wedding_guests WHERE email=lower(trim(guest_email));
IF gid IS NULL THEN RETURN NULL; END IF;
SELECT coalesce(jsonb_agg(jsonb_build_object('id',e.id,'title',e.title,'description',e.description,'date',e.event_date,'time',e.event_time,'venue',e.venue,'address',e.address,'dressCode',e.dress_code) ORDER BY e.sort_order),'[]'::jsonb) INTO result FROM public.wedding_events e JOIN public.wedding_guest_events ge ON e.id=ge.event_id WHERE ge.guest_id=gid;
RETURN jsonb_build_object('events',result);
END; $$;
REVOKE ALL ON FUNCTION public.lookup_wedding_invite(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.lookup_wedding_invite(text) TO anon,authenticated,service_role;