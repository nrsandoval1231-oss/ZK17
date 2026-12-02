import Link from 'next/link';
import { recruitingLinks } from '@/content/navigation';
import { recruitingFilm } from '@/content/site';

export default function RecruitingActions({ className = '' }: { className?: string }) {
  return (
    <nav className={`recruiting-actions ${className}`} aria-label="Recruiting quick links">
      <Link className="recruiting-action-primary" prefetch={false} href={recruitingLinks.profile}>View recruiting profile</Link>
      <a href={recruitingFilm.hudlUrl}>Watch recruiting film</a>
      <Link prefetch={false} href={recruitingLinks.contact}>Recruiting inquiries</Link>
    </nav>
  );
}
