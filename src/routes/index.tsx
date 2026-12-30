import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Heart, LoaderCircle, LockKeyhole, Mail, Sparkles } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { emailSchema, parseInvitation } from '@/lib/invitation';
import { useInvitation } from '@/lib/invitation-context';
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

function Wedding() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setInvitation } = useInvitation();
  const navigate = useNavigate();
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
      setInvitation(result);
      await navigate({ to: '/invitation' });
    } catch {
      setError('Your invitation couldn’t be opened just yet. Please try again in a moment.');
    } finally { setLoading(false); }
  }
  return <div className="wedding-page">
    <header className="site-header">
      <a className="monogram" href="#home" aria-label="Mamta and Pratik home">m<span>&</span>p<span className="monogram-leaf">✧</span></a>
      <nav aria-label="Main navigation"><a className="nav-invite" href="#invitation">Your invitation <ArrowUpRight size={14} /></a></nav>
    </header>
    <main id="home">
      <section className="welcome-section" aria-labelledby="wedding-title">
        <div className="artwork-wrap">
          <div className="artwork-frame">
            <img className="garden-art" src={import.meta.env.DEV ? '/images/wedding-garden.webp' : garden.url} alt="A hand-painted garden and pavilion framed by a floral palace arch" fetchPriority="high" width={1104} height={1472} onError={event => {
              const image = event.currentTarget;
              if (image.getAttribute('src') !== '/images/wedding-garden.webp') image.src = '/images/wedding-garden.webp';
            }} />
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
          <div className="preview-copy"><span>A little magic awaits inside.</span><span>Enter your email to break the seal.</span></div>
        </div>
      </section>
      <section className="closing-note"><Sparkles size={23} strokeWidth={1} /><p>Of all the things we’ll remember,<br /><em>being surrounded by you will be our favourite.</em></p><span>With love,</span><div>Mamta & Pratik</div></section>
    </main>
    <footer><a className="footer-monogram" href="#home">m & p</a><span>MADE WITH LOVE. SHARED WITH YOU.</span><a href="#home">Back to the beginning <ChevronDown size={13} /></a></footer>
  </div>;
}
