import { Injectable, signal } from '@angular/core';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

@Injectable({
  providedIn: 'root',
})
export class LightboxService {
  private readonly currentImage = signal<LightboxImage | null>(null);
  private previousOverflow = '';

  readonly image = this.currentImage.asReadonly();

  open(image: LightboxImage): void {
    if (this.currentImage() === null) {
      this.previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    this.currentImage.set(image);
  }

  close(): void {
    if (this.currentImage() === null) {
      return;
    }
    this.currentImage.set(null);
    document.body.style.overflow = this.previousOverflow;
  }
}
