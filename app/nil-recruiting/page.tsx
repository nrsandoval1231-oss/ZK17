import type { Metadata } from 'next';
import Link from 'next/link';
import RouteHeader from '@/components/route-header';
import { nilContactRecord, publicNilContact, inquiryPageRecord, recruitingInquiryHref, mediaInquiryHref } from '@/content/contact';
import { profile } from '@/content/site';

export const metadata: Metadata = {
  title: `Recruiting, NIL and Media Inquiries | ${profile.name}`,
  description: `Public contact routes for college football recruiting, NIL partnerships and media inquiries about ${profile.name}.`,
  alternates: { canonical: '/nil-recruiting/' },
};

export default function NilRecruitingPage() {
  const contact = publicNilContact(nilContactRecord);
  const inquiryPage = publicNilContact(inquiryPageRecord);
  return (
    <>
      <RouteHeader />
      <main id="main" className="route-page">
        <p className="eyebrow">{profile.name.toUpperCase()} / CLASS OF {profile.classYear}</p>
        <h1>THE NEXT<br />CONVERSATION.</h1>
        <p>{profile.position} · #{profile.number} · {profile.school} · {profile.location}</p>
        <div className="inquiry-options">
          <article>
            <h2>RECRUITING</h2>
            <p>For college football coaches and staff.</p>
            <Link prefetch={false} className="text-action" href="/recruiting/">VIEW RECRUITING PROFILE</Link>
            {contact && <p><a className="text-action" href={recruitingInquiryHref(contact)}>RECRUITING INQUIRY</a></p>}
          </article>
          <article>
            <h2>NIL & BUSINESS</h2>
            <p>For brand partnerships and business inquiries.</p>
            {contact && <a className="text-action" href={contact.href}>PARTNERSHIP INQUIRY</a>}
          </article>
          <article>
            <h2>MEDIA</h2>
            <p>For interview requests and press inquiries.</p>
            {contact && <a className="text-action" href={mediaInquiryHref(contact)}>MEDIA INQUIRY</a>}
          </article>
        </div>
        {inquiryPage && <p><a className="text-action" href={inquiryPage.href}>TEAM SPORTS AGENCY CONTACT PAGE</a></p>}
      </main>
    </>
  );
}
