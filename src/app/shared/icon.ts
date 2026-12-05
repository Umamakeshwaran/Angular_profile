import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ICONS } from '../data/icons.data';

/**
 * Inline SVG icon. The markup comes only from the constant ICONS table in this project
 * (never from user input), so it is safe to mark as trusted.
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="icon-wrap" [innerHTML]="markup()"></span>`,
})
export class Icon {
  readonly name = input.required<string>();

  private readonly sanitizer = inject(DomSanitizer);

  protected readonly markup = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(
      `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ` +
        `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">` +
        `${ICONS[this.name()] ?? ''}</svg>`,
    ),
  );
}
