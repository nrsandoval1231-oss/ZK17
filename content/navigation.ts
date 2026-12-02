export const seniorSeasonLink = {
  href: '/football-1/',
  label: 'The High School Senior Season',
} as const;

export const recruitingLinks = {
  profile: '/recruiting/',
  film: '/recruiting/#film',
  contact: '/recruiting/#contact',
} as const;

export const navigationDestinations = [
  ['/', 'HOME'],
  [recruitingLinks.profile, 'RECRUITING'],
  [seniorSeasonLink.href, 'SENIOR SEASON FILM'],
  ['/about/', 'ABOUT'],
  ['/nil-recruiting/', 'INQUIRIES'],
] as const;
