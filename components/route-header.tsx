'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import BrandLogo from './brand-logo';
import { navigationDestinations } from '@/content/navigation';

const desktopNav = '(min-width: 900px)';

export default function RouteHeader() {
  const pathname = usePathname().replace(/\/$/, '');
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus());
  };

  useLayoutEffect(() => {
    if (!open) return;
    const priorOverflow = document.body.style.overflow;
    const content = document.getElementById('main');
    const priorInert = content?.inert ?? false;
    document.body.style.overflow = 'hidden';
    if (content) content.inert = true;

    let focusFrame = 0;
    let focusAttempts = 0;
    const focusClose = () => {
      const button = nav.current?.querySelector('button');
      if (!button) return;
      if (getComputedStyle(button).visibility === 'visible') button.focus({ preventScroll: true });
      if (document.activeElement !== button && ++focusAttempts < 10) focusFrame = requestAnimationFrame(focusClose);
    };
    focusFrame = requestAnimationFrame(focusClose);
    const media = matchMedia(desktopNav);
    const releaseOnDesktop = () => {
      if (!media.matches) return;
      setOpen(false);
      requestAnimationFrame(() => {
        if (media.matches) nav.current?.querySelector('a')?.focus({ preventScroll: true });
      });
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab' || !nav.current) return;
      const items = [...nav.current.querySelectorAll<HTMLElement>('button,a')];
      const first = items[0];
      const last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    releaseOnDesktop();
    document.addEventListener('keydown', keyboard);
    media.addEventListener('change', releaseOnDesktop);
    return () => {
      cancelAnimationFrame(focusFrame);
      if (content) content.inert = priorInert;
      document.body.style.overflow = priorOverflow;
      document.removeEventListener('keydown', keyboard);
      media.removeEventListener('change', releaseOnDesktop);
    };
  }, [open]);

  return (
    <header className="site-header">
      <Link prefetch={false} className="brand" href="/" aria-label="Zephyr Kreye — ZK17 home" onClick={() => setOpen(false)}>
        <BrandLogo className="header-logo" />
      </Link>
      <nav ref={nav} id="route-nav" className={open ? 'site-nav nav-open' : 'site-nav'} aria-label="Main navigation">
        <button className="nav-close" onClick={close}>CLOSE</button>
        {navigationDestinations.map(([href, label]) => (
          <Link prefetch={false} key={href} href={href} aria-current={pathname === href.replace(/\/$/, '') ? 'page' : undefined} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
      <button ref={trigger} className="menu-toggle" aria-expanded={open} aria-controls="route-nav" onClick={() => setOpen(!open)}>MENU</button>
    </header>
  );
}
