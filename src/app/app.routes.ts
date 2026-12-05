import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { Family } from './pages/family/family';
import { Personal } from './pages/personal/personal';
import { SelfIntro } from './pages/personal/self-intro/self-intro';

const SITE_TITLE = 'Umamakeshwaran R';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'personal' },
  {
    path: 'personal',
    component: Personal,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'self-intro' },
      { path: 'self-intro', component: SelfIntro, title: `Self intro | ${SITE_TITLE}` },
    ],
  },
  { path: 'family', component: Family, title: `Family | ${SITE_TITLE}` },
  { path: 'contact', component: Contact, title: `Contact | ${SITE_TITLE}` },
  { path: '**', redirectTo: 'personal' },
];
