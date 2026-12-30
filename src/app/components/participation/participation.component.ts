import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LightboxService } from '../../services/lightbox.service';

@Component({
  selector: 'app-participation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div id="participation">
      <div class="flex items-center gap-3">
        <span class="meta-mono">01</span>
        <h3 class="font-display text-[1.35rem] font-bold tracking-[-0.02em] text-[var(--text)] sm:text-[1.55rem]">
          Hackathons &amp; challenges
        </h3>
        <span class="h-px flex-1 bg-[var(--border)]" aria-hidden="true"></span>
      </div>

      <div class="mt-6 grid gap-5 lg:grid-cols-12">
        <article class="surface-card lift-card flex flex-col overflow-hidden lg:col-span-8">
          <div class="p-6 sm:p-7">
            <div class="flex flex-wrap items-center gap-2">
              <span class="badge badge--accent">NASA Space Apps Challenge 2026</span>
              <span class="badge">14–15 November 2026</span>
            </div>

            <div class="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h4 class="font-display text-[1.6rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)] sm:text-[1.85rem]">
                Galactic Problem Solver
              </h4>
              <a
                href="https://github.com/OMAIMA-ASSIF/ASTROMATCH"
                target="_blank"
                rel="noopener noreferrer"
                class="link-underline"
              >
                AstroMatch on GitHub
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
              </a>
            </div>

            <p class="mt-3 max-w-[640px] text-[0.94rem] leading-[1.75] text-[var(--text-muted)]">
              Recognised with a <strong class="font-semibold text-[var(--text)]">Galactic Problem Solver</strong>
              certificate for outstanding participation in the 2026 NASA Space Apps Challenge, where our team built
              AstroMatch — exploring Earth locations that could analog permanent Moon and Mars base sites.
            </p>

            <div class="mt-5 flex flex-wrap gap-2">
              @for (tag of nasaTags; track tag) {
                <span class="chip">{{ tag }}</span>
              }
            </div>
          </div>

          <div class="mt-auto grid gap-3 border-t border-[var(--border)] bg-[var(--bg-inset)] p-4 sm:grid-cols-2 sm:p-5">
            <figure>
              <button
                type="button"
                class="media-button media-frame media-frame--cover aspect-[4/3]"
                aria-label="Enlarge NASA Space Apps Challenge 2026 certificate"
                (click)="openCertificate()"
              >
                <img
                  src="/assets/participation/nasa-certificate.webp"
                  width="800"
                  height="618"
                  alt="NASA Space Apps Challenge 2026 certificate awarded to Assif Omaima as a Galactic Problem Solver, dated November 14–15, 2026."
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption class="mt-2 text-[0.76rem] leading-relaxed text-[var(--text-subtle)]">
                Certificate — Galactic Problem Solver
              </figcaption>
            </figure>

            <figure>
              <button
                type="button"
                class="media-button media-frame media-frame--cover aspect-[4/3]"
                aria-label="Enlarge NASA Space Apps Challenge 2026 team photo"
                (click)="openTeamPhoto()"
              >
                <img
                  src="/assets/participation/nasa-team.webp"
                  width="800"
                  height="600"
                  alt="Team photo at the NASA Space Apps Challenge 2026 in front of a 1337 Quantum Gate backdrop."
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption class="mt-2 text-[0.76rem] leading-relaxed text-[var(--text-subtle)]">
                Team photo — 1337 Quantum Gate
              </figcaption>
            </figure>
          </div>
        </article>

        <article class="surface-card lift-card flex flex-col overflow-hidden lg:col-span-4">
          <button
            type="button"
            class="media-button media-frame media-frame--cover aspect-[4/3] !rounded-none !border-0"
            aria-label="Enlarge MinMax Hackathon team photo"
            (click)="openMinMaxPhoto()"
          >
            <img
              src="/assets/participation/minmax-hackathon.webp"
              width="800"
              height="599"
              alt="Team of four at the MinMax Hackathon holding certificates."
              loading="lazy"
              decoding="async"
            />
          </button>

          <div class="flex flex-1 flex-col p-6 sm:p-7">
            <span class="badge w-fit">MinMax Hackathon</span>
            <h4 class="font-display mt-4 text-[1.45rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)]">
              Team participant
            </h4>
            <p class="mt-3 text-[0.92rem] leading-[1.75] text-[var(--text-muted)]">
              Collaborated in a multidisciplinary team to shape an idea, build a prototype and present it during the
              MinMax Hackathon — a compact exercise in teamwork, prioritisation and communicating a solution clearly.
            </p>

            <div class="mt-auto flex flex-wrap gap-2 pt-6">
              @for (tag of minmaxTags; track tag) {
                <span class="chip">{{ tag }}</span>
              }
            </div>
          </div>
        </article>
      </div>
    </div>
  `,
})
export class ParticipationComponent {
  private readonly lightbox = inject(LightboxService);

  readonly nasaTags = ['Team collaboration', 'Problem solving', 'AstroMatch'];
  readonly minmaxTags = ['Teamwork', 'Rapid prototyping', 'Presentation'];

  openCertificate(): void {
    this.lightbox.open({
      src: '/assets/participation/nasa-certificate.webp',
      alt: 'NASA Space Apps Challenge 2026 certificate awarded to Assif Omaima as a Galactic Problem Solver.',
      caption: 'NASA Space Apps Challenge 2026 — Galactic Problem Solver certificate awarded to Assif Omaima, November 14–15, 2026.',
    });
  }

  openTeamPhoto(): void {
    this.lightbox.open({
      src: '/assets/participation/nasa-team.webp',
      alt: 'Team photo at the NASA Space Apps Challenge 2026 in front of a 1337 Quantum Gate backdrop.',
      caption: 'NASA Space Apps Challenge 2026 — team at 1337 Quantum Gate.',
    });
  }

  openMinMaxPhoto(): void {
    this.lightbox.open({
      src: '/assets/participation/minmax-hackathon.webp',
      alt: 'Team of four at the MinMax Hackathon holding certificates.',
      caption: 'MinMax Hackathon — team photo with certificates.',
    });
  }
}
