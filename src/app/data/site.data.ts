export interface NavTab {
  path: string;
  label: string;
  icon: string;
}

export const SITE = {
  name: 'Umamakeshwaran R',
  shortRole: 'SRE & DevOps Lead',
};

/** Top-level tabs. */
export const NAV_TABS: NavTab[] = [
  { path: '/personal', label: 'Personal', icon: 'user' },
  { path: '/family', label: 'Family', icon: 'heart' },
  { path: '/contact', label: 'Contact', icon: 'mail' },
];

/** Sub-tabs inside Personal. Add an entry here (and a route) to add another sub-tab. */
export const PERSONAL_SUBTABS: { path: string; label: string }[] = [
  { path: '/personal/self-intro', label: 'Self intro' },
];

export const CONTACT = {
  phone: '+91 98943 85164',
  phoneCopy: '+919894385164',
  phoneHref: 'tel:+919894385164',
  email: 'makeshmax@gmail.com',
  emailHref: 'mailto:makeshmax@gmail.com',
  location: 'India',
  websiteLabel: 'uyron.in',
  websiteHref: 'https://uyron.in/',
};

export const CONTACT_TOPICS: string[] = [
  'Azure platforms',
  'Kubernetes (AKS)',
  'SRE practices',
  'CI/CD and DevSecOps',
  'Observability',
  'FinOps',
];
