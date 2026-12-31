import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Flower2, Heart, LoaderCircle, MapPin, Navigation, Wine } from 'lucide-react';
import { useInvitation } from '@/lib/invitation-context';
import { directionsUrl } from '@/lib/directions';
import type { WeddingEvent } from '@/lib/invitation';
import { EventCountdown } from '@/lib/event-countdown';

export const Route = createFileRoute('/invitation')({
  head: () => ({ meta: [
    { title: 'Your Invitation — Mamta & Pratik' },
    { name: 'description', content: 'Open your personal invitation and find directions to your wedding celebrations.' },
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'referrer', content: 'no-referrer' },
    { property: 'og:title', content: 'Your Invitation — Mamta & Pratik' },
    { property: 'og:description', content: 'A personal invitation, with love from Mamta and Pratik.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: InvitationPage,
});

function EventDetails({ event, origin }: { event: WeddingEvent; origin: string }) {
  const Icon = event.id === 'mehendi' ? Flower2 : event.id === 'party' ? Wine : Heart;
  const destination = event.address ?? event.venue;
  return <article className="event-detail" aria-label={`${event.title} details`}>
    <div className="event-icon"><Icon aria-hidden="true" /></div>
    <div><h3>{event.title}</h3><p>{event.description}</p>
      <EventCountdown event={event} />
      <div className="event-information">
        <span>{event.date ?? 'Date to be announced'} · {event.time ?? 'Time to be announced'}</span>
        <span><MapPin size={14} aria-hidden="true" />{event.venue ?? 'Venue to be announced'}</span>
        {event.address && event.address !== event.venue && <span>{event.address}</span>}
        {event.dressCode && <span>Dress code: {event.dressCode}</span>}
        {destination && <a target="_blank" rel="noopener noreferrer" href={directionsUrl(destination, origin)}>Directions to {event.title} <ArrowUpRight size={14} aria-hidden="true" /></a>}
      </div>
    </div>
  </article>;
}

function InvitationPage() {
  const { invitation } = useInvitation();
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [address, setAddress] = useState('');
  const [location, setLocation] = useState('');
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  function locate() {
    setLocationError('');
    if (!navigator.geolocation) { setLocationError('Location is unavailable in this browser. Enter your starting address instead.'); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(position => {
      setLocation(`${position.coords.latitude},${position.coords.longitude}`);
      setAddress(''); setLocating(false);
    }, error => {
      setLocating(false);
      setLocationError(error.code === 1 ? 'Location access was not granted. Enter your starting address instead.' : 'We couldn’t find your location. Enter your starting address instead.');
    }, { timeout: 10000, maximumAge: 60000 });
  }
  return <div className="wedding-page">
    <header className="site-header"><Link to="/" className="monogram" aria-label="Mamta and Pratik home">m<span>&</span>p<span className="monogram-leaf">✧</span></Link><nav aria-label="Invitation navigation"><Link to="/">Use a different email</Link></nav></header>
    <main className="invitation-page">
      {!invitation ? <section className="opening-scene"><p className="eyebrow burgundy">A LITTLE ENVELOPE, JUST FOR YOU</p><h1>Your invitation awaits.</h1><p className="reveal-intro">Please enter your email on the home page to open your personal invitation. For privacy, refreshing this page asks you to open it again.</p><Link className="primary-button" to="/">Find my invitation <ArrowRight size={16} /></Link></section> : !opened ? <section className="opening-scene">
        <p className="eyebrow burgundy">SOMETHING BEAUTIFUL IS INSIDE</p><h1>You’re part of our story.</h1>
        <div className={`opening-envelope ${opening ? 'breaking-seal' : ''}`} onAnimationEnd={e => { if (e.animationName === 'envelope-open') { setOpened(true); setOpening(false); } }}><div className="envelope-back" /><div className="envelope-fold" /><div className="envelope-flap" /><button className="wax-seal" disabled={opening} onClick={() => setOpening(true)} aria-label="Break the seal and open invitation">m<span>&</span>p</button><span className="envelope-dedication">for you, with love</span></div>
        <p className="seal-hint">Tap the seal to open your invitation</p><button className="text-button" onClick={() => setOpened(true)}>Open without animation <ArrowRight size={13} /></button>
      </section> : <section className="revealed-invitation">
        <p className="eyebrow burgundy">WITH LOVE, YOU’RE INVITED</p><h1>Mamta <em>&</em> Pratik</h1><p className="reveal-intro">We can’t wait to celebrate these moments with you.</p>
        <div className="directions-panel">
          <h2>Your journey to the celebrations</h2><p>Choose a starting point, then open directions for your event below.</p>
          <label htmlFor="starting-address">STARTING ADDRESS</label><div className="email-input-wrap"><MapPin size={17} aria-hidden="true" /><input id="starting-address" value={address} placeholder="Your address or city" onChange={e => { setAddress(e.target.value); setLocation(''); setLocationError(''); }} /></div>
          <button className="location-button" onClick={locate} disabled={locating}>{locating ? <LoaderCircle size={15} className="loading-icon" /> : <Navigation size={15} />} {locating ? 'Finding your location…' : 'Use my current location'}</button>
          {location && <p role="status">Your current location is selected. You can enter an address to change it.</p>}
          {locationError && <p role="alert" className="form-error">{locationError}</p>}
          <p className="directions-privacy">Location is requested only when you choose it. Opening directions shares your starting point and event destination with Google Maps in a new tab. Neither is saved here.</p>
        </div>
        {invitation.events.map(event => <EventDetails key={event.id} event={event} origin={location || address} />)}
        <p className="reveal-signoff">Here’s to a beautiful beginning. <Heart size={12} /></p>
      </section>}
    </main>
  </div>;
}
