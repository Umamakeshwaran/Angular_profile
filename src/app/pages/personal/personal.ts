import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PERSONAL_SUBTABS } from '../../data/site.data';

/** The Personal tab: a sub-tab bar plus the active sub-page. */
@Component({
  selector: 'app-personal',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './personal.html',
})
export class Personal {
  protected readonly subtabs = PERSONAL_SUBTABS;
}
