import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Flower2, Heart, LoaderCircle, LockKeyhole, Mail, MapPin, Sparkles, Wine, X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { emailSchema, parseInvitation, previewInvitation, type Invitation, type WeddingEvent } from '@/lib/invitation';
import garden from '@/assets/wedding-garden.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Mamta & Pratik — A Celebration of Love' },
    { name: 'description', content: 'Together with our families, we invite you to celebrate the wedding of Mamta and Pratik. Open your personal invitation.' },
    { property: 'og:title', content: 'Mamta & Pratik — A Celebration of Love' },
    { property: 'og:description', content: 'Three celebrations. One beautiful beginning. Your personal wedding invitation awaits.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Wedding,
});

function EventIcon({ id }: { id: string }) {
  if (id === 'mehendi') return <Flower2 aria-hidden="true" />;
  if (id === 'party') return <Wine aria-hidden="true" />;
  return <Heart aria-hidden="true" />;
}
function EventDetails({ event }: { event: WeddingEvent }) {
  return <article className="event-detail">
    <div className="event-icon"><EventIcon id={event.id} /></div>
    <div><h3>{event.title}</h3><p>{event.description}</p>
      <div className="event-information">
        <span>{event.date ?? 'Date to be announced'}{event.time ? ` · ${event.time}` : ' · Time to be announced'}</span>
        <span><MapPin size={14} aria-hidden="true" />{event.venue ?? 'Venue to be announced'}</span>
        {event.address && <span>{event.address}</span>}
        {event.dressCode && <span>Dress code: {event.dressCode}</span>}
        {event.address && <a target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.address)}`}>View directions <ArrowUpRight size={13} /></a>}
      </div>
    </div>
  </article>;
}

function Wedding() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [invite, setInvite] = useState<Invitation | null>(null);
  const [preview, setPreview] = useState(false);
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError('');
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) { setError('Please enter a valid email address.'); return; }
    setLoading(true);
    try {
      const { data, error: lookupError } = await supabase.rpc('lookup_wedding_invite', { guest_email: parsed.data });
      if (lookupError) throw lookupError;
      const result = parseInvitation(data);
      if (!result || !result.events.length) {
        setError('We couldn’t find an invitation for this email. Please use the address your invitation was sent to, or check with Mamta & Pratik.');
        return;
      }
      setInvite(result); setPreview(false); setOpened(false); setOpening(false); setOpen(true);
    } catch {
      setError('Your invitation couldn’t be opened just yet. Please try again in a moment.');
    } finally { setLoading(false); }
  }
  function openPreview() {
    setInvite(previewInvitation); setPreview(true); setOpened(false); setOpening(false); setOpen(true);
  }
  return <div className="wedding-page">
    <header className="site-header">
      <a className="monogram" href="#home" aria-label="Mamta and Pratik home">m<span>&</span>p<span className="monogram-leaf">✧</span></a>
      <nav aria-label="Main navigation"><a href="#celebrations">The celebrations</a><a className="nav-invite" href="#invitation">Your invitation <ArrowUpRight size={14} /></a></nav>
    </header>
    <main id="home">
      <section className="welcome-section" aria-labelledby="wedding-title">
        <div className="artwork-wrap">
          <div className="artwork-frame">
            <img className="garden-art" src={garden.url} alt="A hand-painted garden and pavilion framed by a floral palace arch" fetchPriority="high" />
            <div className="artwork-type">
              <span className="eyebrow">TOGETHER IS A BEAUTIFUL PLACE TO BE</span>
              <h1 id="wedding-title"><span>Mamta</span><span className="name-ampersand">&</span><span>Pratik</span></h1>
              <div className="art-rule"><span />✧<span /></div>
              <p>THE BEGINNING OF OUR FOREVER</p>
            </div>
          </div>
          <span className="artwork-caption">A love to celebrate. A memory to keep.</span>
        </div>
        <div className="welcome-copy" id="invitation">
          <div className="tiny-flower" aria-hidden="true">✳</div>
          <p className="eyebrow burgundy">WITH FULL HEARTS & OPEN ARMS</p>
          <h2>Our favourite people.<br />Our happiest chapter.</h2>
          <p className="intro">Together with our families, we’re starting a new chapter.<br className="desktop-break" /> And it wouldn’t be the same without you.</p>
          <div className="copy-divider"><span /><Heart size={13} strokeWidth={1.3} /><span /></div>
          <div className="invitation-form-wrap">
            <h3>A little envelope, just for you.</h3>
            <p>Enter your email to discover the celebrations<br className="desktop-break" /> we’d love to share with you.</p>
            <form onSubmit={submit} noValidate>
              <label htmlFor="guest-email">YOUR EMAIL ADDRESS</label>
              <div className={`email-input-wrap ${error ? 'invalid' : ''}`}><Mail size={17} strokeWidth={1.4} aria-hidden="true" /><input id="guest-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} maxLength={254} aria-invalid={!!error} aria-describedby={error ? 'email-error' : 'privacy-note'} required /></div>
              {error && <p className="form-error" id="email-error" role="alert">{error}</p>}
              <button className="primary-button" type="submit" disabled={loading || !hydrated}>{loading ? <><LoaderCircle className="loading-icon" size={16} />Finding your invitation…</> : <>Open my invitation <ArrowRight size={17} strokeWidth={1.4} /></>}</button>
            </form>
            <p className="privacy-note" id="privacy-note"><LockKeyhole size={12} strokeWidth={1.4} />A personal invitation. Only your celebrations.</p>
            <p className="family-note">Sharing an invitation? Use your family member’s email.</p>
          </div>
          <div className="envelope-preview" aria-hidden="true"><div className="envelope-back"/><div className="envelope-fold"/><div className="envelope-flap"/><span className="wax-seal">m<span>&</span>p</span><span className="envelope-dedication">with love, always</span></div>
          <div className="preview-copy"><span>A little magic awaits inside.</span><button onClick={openPreview} disabled={!hydrated}>Take a peek at the opening <ArrowUpRight size={12} /></button></div>
        </div>
      </section>
      <section className="celebrations-section" id="celebrations" aria-labelledby="celebrations-title">
        <div className="section-heading"><p className="eyebrow burgundy">THE WEDDING CELEBRATIONS</p><h2 id="celebrations-title">Three moments. One beautiful beginning.</h2><p>Traditions, promises, and a dance floor full of love.</p></div>
        <div className="celebration-cards">
          {previewInvitation.events.map((event, index) => <article className="celebration-card" key={event.id}>
            <span className="event-number">0{index + 1}</span><div className="event-icon"><EventIcon id={event.id} /></div><h3>{event.title}</h3><span className="event-subtitle">{event.id === 'mehendi' ? 'A COLOURFUL BEGINNING' : event.id === 'ceremony' ? 'THE PROMISE OF FOREVER' : 'LOVE, LAUGHTER & DANCING'}</span><p>{event.description}</p>
          </article>)}
        </div>
        <p className="celebrations-note"><LockKeyhole size={12} />Every guest’s journey is a little different. Open your invitation for your event details.</p>
        <a className="back-to-invite" href="#invitation">Find your invitation <ArrowRight size={14} /></a>
      </section>
      <section className="closing-note"><Sparkles size={23} strokeWidth={1} /><p>Of all the things we’ll remember,<br /><em>being surrounded by you will be our favourite.</em></p><span>With love,</span><div>Mamta & Pratik</div></section>
    </main>
    <footer><a className="footer-monogram" href="#home">m & p</a><span>MADE WITH LOVE. SHARED WITH YOU.</span><a href="#home">Back to the beginning <ChevronDown size={13} /></a></footer>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className={`invite-dialog ${opened ? 'is-opened' : ''}`}>
        <DialogTitle className="sr-only">{preview ? 'Preview invitation' : 'Your personal invitation'}</DialogTitle>
        <DialogDescription className="sr-only">{opened ? 'The wedding celebrations included in this invitation.' : 'Break the wax seal to reveal the wedding invitation.'}</DialogDescription>
        {preview && <p className="preview-label">OPENING PREVIEW · NOT A GUEST INVITATION</p>}
        {!opened ? <div className="opening-scene">
          <p className="eyebrow burgundy">SOMETHING BEAUTIFUL IS INSIDE</p>
          <h2>You’re part of our story.</h2>
          <div className={`opening-envelope ${opening ? 'breaking-seal' : ''}`} onAnimationEnd={e => { if (e.animationName === 'envelope-open') { setOpened(true); setOpening(false); } }}><div className="envelope-back" /><div className="envelope-fold"/><div className="envelope-flap"/><button className="wax-seal" disabled={opening} onClick={() => setOpening(true)} aria-label="Break the seal and open invitation">m<span>&</span>p</button><span className="envelope-dedication">for you, with love</span></div>
          <p className="seal-hint">Tap the seal to open your invitation</p>
          <button className="text-button" onClick={() => setOpened(true)}>Open without animation <ArrowRight size={13} /></button>
        </div> : <div className="revealed-invitation">
          <p className="eyebrow burgundy">{preview ? 'A GLIMPSE OF OUR CELEBRATIONS' : 'WITH LOVE, YOU’RE INVITED'}</p>
          <h2>Mamta <em>&</em> Pratik</h2><p className="reveal-intro">{preview ? 'Your real invitation will show only your assigned celebrations.' : 'We can’t wait to celebrate these moments with you.'}</p>
          {invite?.events.map(event => <EventDetails key={event.id} event={event} />)}
          <p className="reveal-signoff">Here’s to a beautiful beginning. <Heart size={12} /></p>
          <button className="primary-button" onClick={() => setOpen(false)}>{preview ? 'Find my invitation' : 'With love, see you there'}<ArrowRight size={16} /></button>
        </div>}
      </DialogContent>
    </Dialog>
  </div>;
}
