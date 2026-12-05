import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NAV_TABS, SITE } from './data/site.data';
import { ThemeService } from './services/theme.service';
import { Icon } from './shared/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  templateUrl: './app.html',
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly tabs = NAV_TABS;
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
}
