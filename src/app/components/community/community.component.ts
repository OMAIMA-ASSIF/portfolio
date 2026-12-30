import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LightboxService, LightboxImage } from '../../services/lightbox.service';

@Component({
  selector: 'app-community',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div id="organizations" class="mt-16 sm:mt-20">
      <div class="flex items-center gap-3">
        <span class="meta-mono">02</span>
        <h3 class="font-display text-[1.35rem] font-bold tracking-[-0.02em] text-[var(--text)] sm:text-[1.55rem]">
          Tech communities
        </h3>
        <span class="h-px flex-1 bg-[var(--border)]" aria-hidden="true"></span>
      </div>

      <div class="mt-6 grid gap-5 lg:grid-cols-2">
        <article class="surface-card lift-card flex flex-col overflow-hidden">
          <div class="p-6 sm:p-7">
            <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <span class="badge badge--accent">GDG on Campus · ENSET Mohammedia</span>
              <span class="meta-mono whitespace-nowrap">Oct 2025 — Present</span>
            </div>

            <h4 class="font-display mt-4 text-[1.55rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)] sm:text-[1.75rem]">
              Social Media Manager
            </h4>
            <p class="mt-3 text-[0.94rem] leading-[1.75] text-[var(--text-muted)]">
              I handle social media communication for the GDG community at ENSET Mohammedia — shaping how workshops,
              sessions and student events are presented and shared.
            </p>

            <div class="mt-5 flex flex-wrap gap-2">
              @for (tag of gdgTags; track tag) {
                <span class="chip">{{ tag }}</span>
              }
            </div>
          </div>

          <div class="mt-auto grid gap-3 border-t border-[var(--border)] bg-[var(--bg-inset)] p-4 sm:p-5">
            <button
              type="button"
              class="media-button media-frame media-frame--cover aspect-[16/9]"
              aria-label="Enlarge GDG community group photo"
              (click)="open(gdgGroup)"
            >
              <img
                [src]="gdgGroup.src"
                width="800"
                height="600"
                [alt]="gdgGroup.alt"
                loading="lazy"
                decoding="async"
              />
            </button>

            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                class="media-button media-frame media-frame--cover aspect-[4/3]"
                aria-label="Enlarge GDG team photo"
                (click)="open(gdgTeam)"
              >
                <img
                  [src]="gdgTeam.src"
                  width="800"
                  height="600"
                  [alt]="gdgTeam.alt"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <button
                type="button"
                class="media-button media-frame media-frame--cover aspect-[4/3]"
                aria-label="Enlarge GDG workshop photo"
                (click)="open(gdgWorkshop)"
              >
                <img
                  [src]="gdgWorkshop.src"
                  width="480"
                  height="640"
                  [alt]="gdgWorkshop.alt"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </div>
          </div>
        </article>

        <article class="surface-card lift-card flex flex-col overflow-hidden">
          <div class="p-6 sm:p-7">
            <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <span class="badge badge--accent">N7 Geeks · ENSET Mohammedia</span>
              <span class="meta-mono whitespace-nowrap">IT Club</span>
            </div>

            <h4 class="font-display mt-4 text-[1.55rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)] sm:text-[1.75rem]">
              Core team member
            </h4>
            <p class="mt-3 text-[0.94rem] leading-[1.75] text-[var(--text-muted)]">
              Core team member of N7 Geeks, the IT club of ENSET Mohammedia, contributing to a community that organizes
              workshops, conferences and student tech events — including helping organize the ENSET Challenge.
            </p>

            <div class="mt-5 flex flex-wrap gap-2">
              @for (tag of n7Tags; track tag) {
                <span class="chip">{{ tag }}</span>
              }
            </div>
          </div>

          <div class="mt-auto grid gap-3 border-t border-[var(--border)] bg-[var(--bg-inset)] p-4 sm:p-5">
            <button
              type="button"
              class="media-button media-frame media-frame--cover aspect-[16/9]"
              aria-label="Enlarge N7 Geeks community group photo"
              (click)="open(n7Group)"
            >
              <img
                [src]="n7Group.src"
                width="1280"
                height="576"
                [alt]="n7Group.alt"
                loading="lazy"
                decoding="async"
              />
            </button>

            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                class="media-button media-frame media-frame--cover aspect-[4/3]"
                aria-label="Enlarge N7 Geeks members photo"
                (click)="open(n7Team)"
              >
                <img
                  [src]="n7Team.src"
                  width="800"
                  height="794"
                  [alt]="n7Team.alt"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <button
                type="button"
                class="media-button media-frame media-frame--cover aspect-[4/3]"
                aria-label="Enlarge N7 Geeks banner photo"
                (click)="open(n7Banner)"
              >
                <img
                  [src]="n7Banner.src"
                  width="800"
                  height="800"
                  [alt]="n7Banner.alt"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  `,
})
export class CommunityComponent {
  private readonly lightbox = inject(LightboxService);

  readonly gdgTags = ['Social media', 'Visual storytelling', 'Community'];

  readonly n7Tags = ['Community organizing', 'Tech events', 'ENSET Challenge'];

  readonly gdgGroup: LightboxImage = {
    src: '/assets/community/gdg-group.webp',
    alt: 'Group photo of the GDG community outdoors at ENSET Mohammedia.',
    caption: 'GDG on Campus ENSET Mohammedia — community group photo.',
  };

  readonly gdgTeam: LightboxImage = {
    src: '/assets/community/gdg-team.webp',
    alt: 'GDG community team members standing together indoors at ENSET Mohammedia.',
    caption: 'GDG on Campus ENSET Mohammedia — team members.',
  };

  readonly gdgWorkshop: LightboxImage = {
    src: '/assets/community/gdg-workshop.webp',
    alt: 'Students working on laptops around a table during a GDG session.',
    caption: 'GDG on Campus ENSET Mohammedia — workshop session.',
  };

  readonly n7Group: LightboxImage = {
    src: '/assets/community/n7geeks-group.webp',
    alt: 'Group photo of community members gathered outdoors at ENSET Mohammedia.',
    caption: 'N7 Geeks — community group photo.',
  };

  readonly n7Team: LightboxImage = {
    src: '/assets/community/n7geeks-team.webp',
    alt: 'N7 Geeks members posing with the club banner.',
    caption: 'N7 Geeks — members at the club banner.',
  };

  readonly n7Banner: LightboxImage = {
    src: '/assets/community/n7geeks-banner.webp',
    alt: 'An N7 Geeks member standing in front of the club banner.',
    caption: 'N7 Geeks — club banner.',
  };

  open(image: LightboxImage): void {
    this.lightbox.open(image);
  }
}
