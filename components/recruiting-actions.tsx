import Link from 'next/link';
import { recruitingLinks } from '@/content/navigation';

export default function RecruitingActions({ className = '' }: { className?: string }) {
  return (
    <nav className={`recruiting-actions ${className}`} aria-label="Recruiting quick links">
      <Link className="recruiting-action-primary" prefetch={false} href={recruitingLinks.profile}>View recruiting profile</Link>
      <Link prefetch={false} href={recruitingLinks.film}>Watch recruiting film</Link>
      <Link prefetch={false} href={recruitingLinks.contact}>Recruiting inquiries</Link>
    </nav>
  );
}
