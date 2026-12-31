import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, Camera, Heart } from 'lucide-react';

export const Route = createFileRoute('/photos')({
  head: () => ({ meta: [
    { title: 'Share Your Photos — Mamta & Pratik' },
    { name: 'description', content: 'A place to share the memories you captured at Mamta and Pratik’s wedding celebrations.' },
    { name: 'robots', content: 'noindex, nofollow' },
    { property: 'og:title', content: 'Share Your Photos — Mamta & Pratik' },
    { property: 'og:description', content: 'Our wedding memories, through your lens.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: PhotosPage,
});

function PhotosPage() {
  return <div className="wedding-page">
    <header className="site-header"><Link to="/" className="monogram" aria-label="Mamta and Pratik home">m<span>&</span>p<span className="monogram-leaf">✧</span></Link><nav aria-label="Photo navigation"><Link to="/">Back to our wedding</Link></nav></header>
    <main className="invitation-page photos-page">
      <Camera className="photos-icon" size={38} strokeWidth={1.1} aria-hidden="true" />
      <p className="eyebrow burgundy">THE MOMENTS WE’LL KEEP FOREVER</p>
      <h1>Our memories,<br />through your lens.</h1>
      <p className="reveal-intro">The happy tears, the little details, the dance-floor magic.<br />We’d love to see the celebrations through your eyes.</p>
      <section className="upload-coming-soon" aria-labelledby="upload-status">
        <h2 id="upload-status">Photo uploads are coming soon.</h2>
        <p>Please keep your favourite photos safe and check back here. Uploads aren’t connected yet, so no photos can be submitted or saved on this page.</p>
      </section>
      <Link className="text-button" to="/"><ArrowLeft size={14} /> Back to our wedding</Link>
      <p className="reveal-signoff">Thank you for being part of our story. <Heart size={12} aria-hidden="true" /></p>
    </main>
  </div>;
}