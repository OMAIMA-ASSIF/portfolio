import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section
      id="home"
      class="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-32"
    >
      <div class="container-shell">
        <div class="hero-grid">
          <div>
            <div class="rise-in">
              <span class="badge badge--success">
                <span class="status-dot" aria-hidden="true"></span>
                Open to PFE &amp; backend engineering opportunities
              </span>
            </div>

            <p class="eyebrow rise-in rise-delay-1 mt-7">Software &amp; AI Engineer · ENSET Mohammedia</p>

            <h1 class="hero-name rise-in rise-delay-1 mt-5" aria-label="Omaima Assif">
              <span class="hero-name__line" aria-hidden="true">
                <span>OM</span><span class="display-title__accent">AI</span><span>MA</span>
              </span>
              <span class="hero-name__line" aria-hidden="true">
                <span>AS</span><span class="display-title__accent">SI</span><span>F</span>
              </span>
            </h1>

            <p class="hero-tagline rise-in rise-delay-2 mt-6">
              Backend systems that hold up.
              <strong class="hero-tagline__accent">AI that earns its place.</strong>
            </p>

            <p class="rise-in rise-delay-2 mt-6 max-w-[590px] text-[1.02rem] leading-[1.75] text-[var(--text-muted)] sm:text-[1.08rem]">
              I'm a final-year Software &amp; Distributed Computing Systems engineering student. I build secure
              microservices, event-driven flows and practical AI features with Java, Spring Boot, Kafka, MCP and Angular.
            </p>

            <div class="rise-in rise-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" class="btn btn--primary" (click)="scrollTo('projects', $event)">
                Explore selected work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
              <a href="#contact" class="btn btn--ghost" (click)="scrollTo('contact', $event)">Get in touch</a>
              <a
                href="https://github.com/OMAIMA-ASSIF"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-button"
                aria-label="Omaima Assif on GitHub"
                title="GitHub"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            </div>

            <div class="rise-in rise-delay-4 mt-10 border-t border-[var(--border)] pt-5">
              <p class="meta-mono">Core toolkit</p>
              <div class="mt-3 flex flex-wrap gap-2">
                @for (tech of toolkit; track tech) {
                  <span class="chip">{{ tech }}</span>
                }
              </div>
            </div>
          </div>

          <div class="rise-in rise-delay-2 relative mx-auto w-full max-w-[420px] lg:max-w-none">
            <div
              class="absolute -inset-5 rounded-[42px] bg-[var(--accent-soft)] blur-2xl"
              aria-hidden="true"
            ></div>

            <div class="portrait-frame relative aspect-[4/5] w-full">
              <img
                src="/assets/profile-900.webp"
                srcset="/assets/profile-480.webp 480w, /assets/profile-900.webp 900w"
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 420px, 82vw"
                width="900"
                height="901"
                alt="Portrait of Omaima Assif"
                fetchpriority="high"
                decoding="async"
              />
            </div>

            <div class="floating-card right-3 top-4 hidden items-center gap-2 !rounded-full !px-3 !py-2 sm:flex">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-[var(--accent)]" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span class="font-mono text-[10px] font-medium tracking-wide text-[var(--text-muted)]">
                Casablanca, Morocco
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent {
  readonly toolkit = [
    'Java',
    'Spring Boot',
    'Spring Cloud',
    'Apache Kafka',
    'Keycloak',
    'MCP',
    'Angular',
    'Docker',
  ];

  scrollTo(sectionId: string, event: Event): void {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
