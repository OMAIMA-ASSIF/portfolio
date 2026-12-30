import {
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LightboxService } from '../../../services/lightbox.service';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (image(); as img) {
      <div
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Image preview"
        (click)="close()"
      >
        <button
          #closeButton
          type="button"
          class="icon-button absolute right-5 top-5 !bg-white/10 !text-white !border-white/20 hover:!bg-white/20"
          aria-label="Close image preview"
          (click)="close()"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <img [src]="img.src" [alt]="img.alt" (click)="$event.stopPropagation()" />

        @if (img.caption) {
          <p
            class="max-w-2xl text-center text-sm leading-relaxed text-white/75"
            (click)="$event.stopPropagation()"
          >
            {{ img.caption }}
          </p>
        }
      </div>
    }
  `,
})
export class LightboxComponent {
  private readonly lightbox = inject(LightboxService);

  @ViewChild('closeButton') private closeButton?: ElementRef<HTMLButtonElement>;

  readonly image = this.lightbox.image;

  private previousFocus: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const current = this.image();
      if (current) {
        this.previousFocus = document.activeElement as HTMLElement | null;
        setTimeout(() => this.closeButton?.nativeElement.focus());
      } else if (this.previousFocus) {
        this.previousFocus.focus();
        this.previousFocus = null;
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  close(): void {
    this.lightbox.close();
  }
}
