import {
  Component,
  ElementRef,
  HostListener,
  Injector,
  ViewChild,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project, featuredProjects, otherProjects } from '../../data/projects.data';
import { SectionHeadingComponent } from '../shared/section-heading/section-heading.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  template: `
    <section id="projects" class="section-pad section-divider">
      <div class="container-shell">
        <app-section-heading
          before="W"
          highlight="OR"
          after="K"
          subtitle="Systems built to"
          subtitleAccent="hold up"
          lead="Three case studies anchor the work below: agentic AI in banking, a REST / gRPC / Kafka patient platform and Rihla, a multilingual AI tour guide built by a five-person team. Open a case study for the architecture and trade-offs."
        />

        <div class="space-y-5">
          @for (project of featured; track project.id; let i = $index) {
            <article class="surface-card lift-card overflow-hidden">
              <div class="grid lg:grid-cols-12">
                <div class="lg:col-span-6" [ngClass]="i % 2 === 1 ? 'lg:order-2' : ''">
                  <button
                    type="button"
                    class="group relative block h-full w-full cursor-zoom-in border-b border-[var(--border)] bg-[var(--bg-inset)] p-4 text-left lg:border-b-0 sm:p-6"
                    [ngClass]="i % 2 === 1 ? 'lg:border-l' : 'lg:border-r'"
                    [attr.aria-label]="'Open case study: ' + project.title"
                    (click)="openProject(project)"
                  >
                    <span class="media-frame media-frame--contain aspect-[16/10] w-full !rounded-[18px] p-2 sm:p-3" [style.background]="project.id === 'ebank' ? '#06101d' : 'var(--bg-inset)'">
                      <img
                        [src]="project.cover"
                        [alt]="project.coverAlt"
                        width="1344"
                        height="756"
                        loading="lazy"
                        decoding="async"
                        class="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </span>

                    <span class="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--text)] shadow-sm sm:right-8 sm:top-8">
                      Case study
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                    </span>
                  </button>
                </div>

                <div class="flex flex-col p-6 sm:p-8 lg:col-span-6 lg:p-9" [ngClass]="i % 2 === 1 ? 'lg:order-1' : ''">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="badge badge--accent"><span class="status-dot" aria-hidden="true"></span>Featured case study</span>
                    <span class="meta-mono">{{ project.category }}</span>
                  </div>

                  <h3 class="font-display mt-4 text-[1.9rem] font-bold leading-[1.04] tracking-[-0.03em] text-[var(--text)] sm:text-[2.25rem]">
                    {{ project.title }}
                  </h3>

                  <p class="mt-4 text-[0.97rem] leading-[1.75] text-[var(--text-muted)]">
                    {{ project.summary }}
                  </p>

                  <ul class="mt-5 space-y-2.5">
                    @for (highlight of project.highlights; track highlight) {
                      <li class="flex gap-2.5 text-[0.875rem] leading-relaxed text-[var(--text-muted)]">
                        <svg class="mt-[3px] shrink-0 text-[var(--accent)]" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="m8.5 12 2.4 2.4 4.6-4.8" />
                        </svg>
                        <span>{{ highlight }}</span>
                      </li>
                    }
                  </ul>

                  <div class="mt-6 flex flex-wrap gap-2">
                    @for (tech of project.technologies | slice: 0:6; track tech) {
                      <span class="chip">{{ tech }}</span>
                    }
                    @if (project.technologies.length > 6) {
                      <span class="chip">+{{ project.technologies.length - 6 }} more</span>
                    }
                  </div>

                  <div class="mt-auto flex flex-wrap items-center gap-3 pt-8">
                    <button type="button" class="btn btn--primary" (click)="openProject(project)">
                      Read case study
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </button>
                    @if (project.repoUrl) {
                      <a
                        [href]="project.repoUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn--ghost"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                        GitHub
                      </a>
                    }
                  </div>
                </div>
              </div>
            </article>
          }
        </div>

        <div class="mt-16 flex flex-col gap-4 sm:mt-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow">More work</p>
            <h3 class="font-display mt-3 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-[var(--text)] sm:text-[2rem]">
              Products across the stack
            </h3>
          </div>
          <p class="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Ten more builds spanning fintech, education, industrial AI, healthcare, social impact and enterprise
            portals.
          </p>
        </div>

        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (project of others; track project.id) {
            <article class="surface-card lift-card flex flex-col overflow-hidden">
              <button
                type="button"
                class="media-button media-frame media-frame--cover aspect-[16/10] w-full cursor-zoom-in !rounded-none !border-0"
                [attr.aria-label]="'View details: ' + project.title"
                (click)="openProject(project)"
              >
                <img
                  [src]="project.cover"
                  [alt]="project.coverAlt"
                  width="1280"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div class="flex flex-1 flex-col p-5 sm:p-6">
                <span class="meta-mono">{{ project.category }}</span>
                <h4 class="font-display mt-2 text-[1.3rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)]">
                  {{ project.title }}
                </h4>
                <p class="mt-2.5 text-[0.875rem] leading-[1.7] text-[var(--text-muted)]">
                  {{ project.summary }}
                </p>

                <div class="mt-4 flex flex-wrap gap-1.5">
                  @for (tech of project.technologies | slice: 0:3; track tech) {
                    <span class="chip !px-2.5 !text-[10px]">{{ tech }}</span>
                  }
                  @if (project.technologies.length > 3) {
                    <span class="chip !px-2.5 !text-[10px]">+{{ project.technologies.length - 3 }}</span>
                  }
                </div>

                <div class="mt-auto pt-5">
                  <div class="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <button type="button" class="link-underline !text-[0.82rem]" (click)="openProject(project)">
                      View details
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </button>
                    @if (project.repoUrl) {
                      <a
                        [href]="project.repoUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-[var(--text-subtle)] transition-colors hover:text-[var(--text)]"
                        [attr.aria-label]="project.title + ' on GitHub'"
                      >
                        GitHub
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                      </a>
                    }
                  </div>
                </div>
              </div>
            </article>
          }
        </div>
      </div>

      @if (selectedProject(); as project) {
        <div class="modal-backdrop" role="presentation" (click)="closeProject()">
          <div
            class="modal-panel"
            role="dialog"
            aria-modal="true"
            [attr.aria-label]="project.title + ' — project details'"
            (click)="$event.stopPropagation()"
            (keydown)="onModalKeydown($event)"
          >
            <div class="modal-header">
              <div class="flex min-w-0 items-center gap-2.5">
                <span class="badge badge--accent shrink-0">
                  {{ project.featured ? 'Case study' : project.category }}
                </span>
                @if (project.featured) {
                  <span class="meta-mono truncate">{{ project.category }}</span>
                }
              </div>
              <button
                #modalClose
                type="button"
                class="icon-button !h-9 !w-9 shrink-0"
                aria-label="Close project details"
                (click)="closeProject()"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>

            <div class="p-6 sm:p-8 lg:p-10">
              <div class="max-w-3xl">
                <h2 class="font-display text-[2rem] font-bold leading-[1.03] tracking-[-0.035em] text-[var(--text)] sm:text-[2.7rem]">
                  {{ project.title }}
                </h2>
                <p class="mt-4 text-[1rem] leading-[1.8] text-[var(--text-muted)]">
                  {{ project.description }}
                </p>
              </div>

              @if (project.caseStudy; as study) {
                <figure class="mt-8">
                  <div
                    class="media-frame media-frame--contain !rounded-[20px] p-3 sm:p-5"
                    [style.background]="project.id === 'ebank' ? '#06101d' : 'var(--bg-inset)'"
                  >
                    <img
                      [src]="project.images[0].src"
                      [alt]="project.images[0].alt"
                      class="max-h-[460px] w-full object-contain"
                    />
                  </div>
                  <figcaption class="mt-2.5 text-xs text-[var(--text-subtle)]">
                    System architecture — {{ project.title }}
                  </figcaption>
                </figure>

                @if (project.images.length > 1) {
                  <div class="mt-4 grid gap-3 sm:grid-cols-2">
                    @for (image of project.images | slice: 1; track image.src) {
                      <figure class="media-frame media-frame--cover aspect-[2/1] bg-[var(--bg-inset)]">
                        <img
                          [src]="image.src"
                          [alt]="image.alt"
                          loading="lazy"
                          decoding="async"
                          class="h-full w-full object-cover"
                        />
                      </figure>
                    }
                  </div>
                }

                <div class="mt-9 grid gap-8 border-t border-[var(--border)] pt-8 lg:grid-cols-2">
                  <section>
                    <p class="eyebrow eyebrow--plain">The problem</p>
                    <p class="mt-3 text-[0.95rem] leading-[1.8] text-[var(--text-muted)]">{{ study.problem }}</p>
                  </section>
                  <section>
                    <p class="eyebrow eyebrow--plain">The solution</p>
                    <p class="mt-3 text-[0.95rem] leading-[1.8] text-[var(--text-muted)]">{{ study.solution }}</p>
                  </section>
                </div>

                <div class="mt-10 border-t border-[var(--border)] pt-8">
                  <p class="eyebrow eyebrow--plain">Architecture in motion</p>
                  <ol class="mt-5 space-y-4">
                    @for (point of study.architecturePoints; track point; let j = $index) {
                      <li class="flex gap-4">
                        <span class="w-5 shrink-0 pt-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                          {{ (j + 1).toString().padStart(2, '0') }}
                        </span>
                        <p class="text-[0.9rem] leading-[1.75] text-[var(--text-muted)]">{{ point }}</p>
                      </li>
                    }
                  </ol>
                </div>

                <div class="mt-10 border-t border-[var(--border)] pt-8">
                  <p class="eyebrow eyebrow--plain">Technical decisions</p>
                  <div class="mt-5 grid gap-4 md:grid-cols-2">
                    @for (decision of study.decisions; track decision.title) {
                      <div class="surface-card surface-card--flat p-5">
                        <h3 class="text-[0.95rem] font-semibold leading-snug text-[var(--text)]">
                          {{ decision.title }}
                        </h3>
                        <p class="mt-2 text-[0.875rem] leading-[1.7] text-[var(--text-muted)]">
                          {{ decision.body }}
                        </p>
                      </div>
                    }
                  </div>
                </div>

                <div class="mt-10 grid gap-5 lg:grid-cols-2">
                  <div class="rounded-[20px] border border-[var(--border)] bg-[var(--bg-inset)] p-5 sm:p-6">
                    <p class="eyebrow eyebrow--plain">Current scope</p>
                    <p class="mt-3 text-[0.875rem] leading-[1.75] text-[var(--text-muted)]">
                      {{ study.currentScope }}
                    </p>
                  </div>
                  <div class="rounded-[20px] border border-[var(--border)] bg-[var(--bg-inset)] p-5 sm:p-6">
                    <p class="eyebrow eyebrow--plain">Next steps</p>
                    <ul class="mt-3 space-y-2.5">
                      @for (next of study.nextSteps; track next) {
                        <li class="flex gap-2.5 text-[0.875rem] leading-relaxed text-[var(--text-muted)]">
                          <span class="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                          <span>{{ next }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                </div>
              } @else {
                <div class="mt-8 grid gap-3 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
                  @for (image of project.images; track image.src; let first = $first) {
                    <figure
                      class="media-frame media-frame--cover aspect-[16/10] overflow-hidden bg-[var(--bg-inset)]"
                      [ngClass]="first && project.images.length > 1 ? 'sm:col-span-2' : ''"
                    >
                      <img
                        [src]="image.src"
                        [alt]="image.alt"
                        loading="lazy"
                        decoding="async"
                        class="h-full w-full object-cover"
                      />
                    </figure>
                  }
                </div>

                @if (project.highlights.length) {
                  <div class="mt-9 border-t border-[var(--border)] pt-8">
                    <p class="eyebrow eyebrow--plain">Highlights</p>
                    <ul class="mt-4 grid gap-3 sm:grid-cols-2">
                      @for (highlight of project.highlights; track highlight) {
                        <li class="flex gap-2.5 text-[0.9rem] leading-relaxed text-[var(--text-muted)]">
                          <svg class="mt-[3px] shrink-0 text-[var(--accent)]" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="m8.5 12 2.4 2.4 4.6-4.8" />
                          </svg>
                          <span>{{ highlight }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                }
              }

              <div class="mt-10 border-t border-[var(--border)] pt-7">
                <p class="eyebrow eyebrow--plain">Stack</p>
                <div class="mt-4 flex flex-wrap gap-2">
                  @for (tech of project.technologies; track tech) {
                    <span class="chip">{{ tech }}</span>
                  }
                </div>

                <div class="mt-7 flex flex-wrap items-center gap-3">
                  @if (project.repoUrl) {
                    <a
                      [href]="project.repoUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="btn btn--primary btn--sm"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                      View source on GitHub
                    </a>
                  }
                  @if (project.featured) {
                    <a href="#contact" class="btn btn--ghost btn--sm" (click)="closeAndScroll($event, 'contact')">
                      Discuss this work
                    </a>
                  }
                  <button type="button" class="btn btn--ghost btn--sm" (click)="closeProject()">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class ProjectsComponent {
  readonly featured = featuredProjects;
  readonly others = otherProjects;

  readonly selectedProject = signal<Project | null>(null);

  @ViewChild('modalClose') private modalClose?: ElementRef<HTMLButtonElement>;

  private readonly injector = inject(Injector);
  private lastFocused: HTMLElement | null = null;
  private previousOverflow = '';

  openProject(project: Project): void {
    this.lastFocused = document.activeElement as HTMLElement | null;
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.selectedProject.set(project);
    afterNextRender(() => this.modalClose?.nativeElement.focus(), { injector: this.injector });
  }

  closeProject(restoreFocus = true): void {
    if (this.selectedProject() === null) {
      return;
    }
    this.selectedProject.set(null);
    document.body.style.overflow = this.previousOverflow;

    if (restoreFocus) {
      this.lastFocused?.focus();
    }
    this.lastFocused = null;
  }

  closeAndScroll(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeProject(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeProject();
  }

  onModalKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab') {
      return;
    }

    const panel = event.currentTarget as HTMLElement;
    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((element) => element.getClientRects().length > 0);

    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
