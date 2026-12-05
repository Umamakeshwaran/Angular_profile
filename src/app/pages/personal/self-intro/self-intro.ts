import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../../data/profile.data';
import { Icon } from '../../../shared/icon';

@Component({
  selector: 'app-self-intro',
  imports: [RouterLink, Icon],
  templateUrl: './self-intro.html',
})
export class SelfIntro {
  protected readonly profile = PROFILE;
}
