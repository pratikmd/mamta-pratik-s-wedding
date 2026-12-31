import { useEffect, useState } from 'react';
import { ArrowUpRight, Camera } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { canSharePhotos } from './event-clock';

export function PhotoSharing() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(canSharePhotos(Date.now()));
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);
  if (!visible) return null;
  return <section className="photo-sharing" aria-labelledby="photo-sharing-title">
    <Camera size={26} strokeWidth={1.2} aria-hidden="true" />
    <p className="eyebrow burgundy">THE MOMENTS WE’LL KEEP FOREVER</p>
    <h2 id="photo-sharing-title">Our memories, through your lens.</h2>
    <p>Caught a little magic at the celebrations? Share your photos with us after your event.</p>
    <Link className="primary-button" to="/photos">Upload your event photos <ArrowUpRight size={16} aria-hidden="true" /></Link>
    <p className="photo-sharing-note">A place for the moments you captured.</p>
  </section>;
}