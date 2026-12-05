import { Component } from '@angular/core';
import { FAMILY, FAMILY_INTRO } from '../../data/family.data';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-family',
  imports: [Icon],
  templateUrl: './family.html',
})
export class Family {
  protected readonly members = FAMILY;
  protected readonly intro = FAMILY_INTRO;
}
