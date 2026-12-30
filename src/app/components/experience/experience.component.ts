import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LightboxService } from '../../services/lightbox.service';
import { SectionHeadingComponent } from '../shared/section-heading/section-heading.component';

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  template: `
    <section id="experience" class="experience-section section-pad section-divider">
      <div class="experience-aura" aria-hidden="true"></div>

      <div class="container-shell">
        <app-section-heading
          before="EXP"
          highlight="ER"
          after="IENCE"
          subtitle="The path of"
          subtitleAccent="Evolution"
          lead="From founding engineering on a student platform to enterprise full-stack work and applied AI projects — each role sharpened how I design, ship and explain systems."
        />

        <div class="exp-timeline">
          <div class="exp-rail" aria-hidden="true"></div>

          <div class="space-y-14 md:space-y-24">
            @for (exp of experience; track exp.title; let i = $index) {
              <article class="exp-row group">
                <span class="exp-dot" aria-hidden="true"></span>

                <div class="exp-meta">
                  <span class="exp-period">{{ exp.period }}</span>
                  <h3 class="exp-company">{{ exp.company }}</h3>
                </div>

                <div class="exp-body">
                  <h4 class="exp-role">{{ exp.title }}</h4>
                  <p class="exp-desc">{{ exp.description }}</p>
                  <div class="exp-tags">
                    @for (tag of exp.tags; track tag) {
                      <span class="exp-tag">// {{ tag }}</span>
                    }
                  </div>
                </div>

                <span class="exp-trace" aria-hidden="true">Trace_0{{ experience.length - i }}</span>
              </article>
            }
          </div>
        </div>

        <div
          class="mx-auto mt-20 grid max-w-[880px] items-center gap-5 border-t border-[var(--border)] pt-8 sm:mt-28 md:grid-cols-[1.05fr_1fr] md:gap-8"
        >
          <div class="grid grid-cols-2 gap-3">
            <button
              type="button"
              class="media-button media-frame media-frame--cover aspect-square"
              aria-label="Enlarge first whiteboard mentoring photo"
              (click)="openMentoringPhoto(0)"
            >
              <img
                src="/assets/mentoring/whiteboard-1.webp"
                width="592"
                height="592"
                alt="Mentoring session at a whiteboard covered with graph and data-structure notes."
                loading="lazy"
                decoding="async"
              />
            </button>
            <button
              type="button"
              class="media-button media-frame media-frame--cover aspect-square"
              aria-label="Enlarge second whiteboard mentoring photo"
              (click)="openMentoringPhoto(1)"
            >
              <img
                src="/assets/mentoring/whiteboard-2.webp"
                width="602"
                height="602"
                alt="Close view of a mentoring session working through notes on a whiteboard."
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>

          <div>
            <p class="eyebrow eyebrow--plain">Mentoring in practice</p>
            <p class="mt-3 text-[0.9rem] leading-[1.75] text-[var(--text-muted)]">
              Whiteboard sessions from my time as a CS tutor — making abstract concepts tangible and breaking
              problems down one step at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  private readonly lightbox = inject(LightboxService);

  readonly experience: ExperienceItem[] = [
    {
      title: 'Full-Stack AI Engineer',
      company: 'EMSI – LPRI',
      period: 'Jun 2026 — Jul 2026',
      description:
        'Built ThermoSim, a web-based dynamic thermal simulation platform, bringing together a full-stack interface, machine learning and computer vision components.',
      tags: ['Docker', 'Jenkins', 'Machine Learning', 'Python', 'Node.js', 'Express', 'MongoDB'],
    },
    {
      title: 'Founding Engineer',
      company: 'KritW9rit Startup',
      period: 'Feb 2026 — Present',
      description:
        'Built the entire platform from scratch, including stack selection and system architecture. Leading development of core features, security protocols and deployment while keeping the product maintainable and scalable.',
      tags: ['Product Development', 'Architecture', 'Scaling'],
    },
    {
      title: 'CS Tutor',
      company: 'Mentorship',
      period: 'Oct 2025 — Jan 2026',
      description:
        'Strengthening CS fundamentals. Teaching low-level C optimization and architecture, and working through data structures and algorithms with students on the whiteboard.',
      tags: ['C', 'Architecture', 'Mentorship'],
    },
    {
      title: 'Full-Stack Developer',
      company: 'SUEZ',
      period: 'Jul 2025 — Aug 2025',
      description:
        'Built data-driven web tools for environmental monitoring and client ERP access, connecting frontend interfaces to enterprise data through secure middleware.',
      tags: ['Dynamics 365', 'Node.js', 'Express', 'React', 'PostgreSQL', 'Tailwind CSS'],
    },
  ];

  private readonly mentoringPhotos = [
    {
      src: '/assets/mentoring/whiteboard-1.webp',
      alt: 'Mentoring session at a whiteboard covered with graph and data-structure notes.',
      caption: 'Whiteboard session — working through graphs and problem solving.',
    },
    {
      src: '/assets/mentoring/whiteboard-2.webp',
      alt: 'Close view of a mentoring session working through notes on a whiteboard.',
      caption: 'Whiteboard session — breaking a problem down step by step.',
    },
  ];

  openMentoringPhoto(index: number): void {
    this.lightbox.open(this.mentoringPhotos[index]);
  }
}
