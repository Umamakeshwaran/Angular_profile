import { Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

/** Light / dark theme. The first value is set by a small script in index.html. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(this.initialTheme());

  readonly isDark = (): boolean => this.theme() === 'dark';

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage blocked: the theme still changes for this visit */
    }
  }

  private initialTheme(): Theme {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }
}
