import { Component, signal } from '@angular/core';
import { CONTACT, CONTACT_TOPICS } from '../../data/site.data';
import { Icon } from '../../shared/icon';

type CopyKind = 'phone' | 'email';

@Component({
  selector: 'app-contact',
  imports: [Icon],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly contact = CONTACT;
  protected readonly topics = CONTACT_TOPICS;

  /** Which button just copied (shows "Copied" for two seconds). */
  protected readonly copied = signal<CopyKind | null>(null);
  /** Text announced to screen readers. */
  protected readonly status = signal('');

  private timer: ReturnType<typeof setTimeout> | undefined;

  protected async copy(kind: CopyKind): Promise<void> {
    const text = kind === 'phone' ? this.contact.phoneCopy : this.contact.email;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      this.copied.set(null);
      this.status.set('Copy is not available in this browser. Please select the text instead.');
      return;
    }
    this.copied.set(kind);
    this.status.set(kind === 'phone' ? 'Phone number copied' : 'Email address copied');
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.copied.set(null);
      this.status.set('');
    }, 2000);
  }
}
