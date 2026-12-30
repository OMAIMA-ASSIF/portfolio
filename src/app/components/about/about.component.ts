import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeadingComponent } from '../shared/section-heading/section-heading.component';

interface Principle {
  title: string;
  body: string;
}

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  template: `
    <section id="about" class="section-pad section-divider">
      <div class="container-shell">
        <app-section-heading
          before="AB"
          highlight="OU"
          after="T"
          subtitle="Backend depth, product"
          subtitleAccent="perspective"
          lead="I enjoy problems where data has to stay consistent, service boundaries are real and AI has to be useful — not just impressive in a demo."
        />

        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-7">
            <div class="space-y-5 text-[1.02rem] leading-[1.8] text-[var(--text-muted)]">
              <p>
                I'm <strong class="font-semibold text-[var(--text)]">Omaima</strong>, a final-year Software &amp;
                Distributed Computing Systems engineering student at ENSET Mohammedia, based in Casablanca. My work sits
                where backend engineering meets applied AI: distributed services that communicate reliably, secure APIs
                and AI features that solve a real workflow problem.
              </p>
              <p>
                Across banking, healthcare, energy and education projects, I've built a multi-service e-banking platform
                with Spring Cloud, Keycloak, Kafka and MCP-based agents; a patient management system around REST, gRPC
                and event streaming; and full-stack products from data model to interface. I care about clear
                boundaries, observable behaviour and decisions I can explain.
              </p>
            </div>

            <div class="mt-10 grid gap-4 sm:grid-cols-3">
              @for (principle of principles; track principle.title; let i = $index) {
                <article class="surface-card surface-card--flat p-5">
                  <span class="meta-mono">0{{ i + 1 }}</span>
                  <h3 class="mt-3 text-[0.95rem] font-semibold leading-snug text-[var(--text)]">
                    {{ principle.title }}
                  </h3>
                  <p class="mt-2 text-[0.84rem] leading-relaxed text-[var(--text-muted)]">
                    {{ principle.body }}
                  </p>
                </article>
              }
            </div>
          </div>

          <aside class="lg:col-span-5">
            <div class="surface-card p-6 sm:p-7">
              <div class="flex items-center gap-4">
                <img
                  src="/assets/profile-480.webp"
                  width="480"
                  height="480"
                  alt="Omaima Assif"
                  loading="lazy"
                  decoding="async"
                  class="h-14 w-14 rounded-2xl border border-[var(--border)] object-cover"
                />
                <div>
                  <p class="font-display text-lg font-bold leading-tight text-[var(--text)]">Omaima Assif</p>
                  <p class="meta-mono mt-1">Software &amp; AI Engineer</p>
                </div>
              </div>

              <dl class="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                <div class="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <dt class="meta-mono sm:shrink-0">Based in</dt>
                  <dd class="text-sm font-medium text-[var(--text)] sm:text-right">Casablanca, Morocco</dd>
                </div>
                <div class="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <dt class="meta-mono sm:shrink-0">Education</dt>
                  <dd class="text-sm font-medium leading-relaxed text-[var(--text)] sm:text-right">
                    Final-year Engineering — Software &amp; Distributed Computing Systems, ENSET Mohammedia
                  </dd>
                </div>
                <div class="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <dt class="meta-mono sm:shrink-0">Focus</dt>
                  <dd class="text-sm font-medium text-[var(--text)] sm:text-right">
                    Backend · Distributed systems · Applied AI
                  </dd>
                </div>
                <div class="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <dt class="meta-mono sm:shrink-0">Availability</dt>
                  <dd class="text-sm font-medium text-[var(--text)] sm:text-right">
                    Open to PFE &amp; engineering internships
                  </dd>
                </div>
              </dl>

              <div class="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                <a href="https://github.com/OMAIMA-ASSIF" target="_blank" rel="noopener noreferrer" class="link-underline">
                  GitHub
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </a>
                <a href="https://www.linkedin.com/in/omaima-assif-093549295/" target="_blank" rel="noopener noreferrer" class="link-underline">
                  LinkedIn
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </a>
                <a href="mailto:omaima.assif-etu@etu.univh2c.ma" class="link-underline">Email</a>
              </div>
            </div>

            <div class="mt-4 grid grid-cols-3 gap-3">
              @for (stat of stats; track stat.label) {
                <div class="surface-card surface-card--flat p-4 text-center">
                  <p class="font-display text-[1.65rem] font-bold leading-none text-[var(--text)]">{{ stat.value }}</p>
                  <p class="meta-mono mt-2 !text-[9px] leading-relaxed">{{ stat.label }}</p>
                </div>
              }
            </div>
          </aside>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly principles: Principle[] = [
    {
      title: 'Boundaries before buzzwords',
      body: 'Services own their data. REST, gRPC and Kafka are picked per interaction, not because they look good on a diagram.',
    },
    {
      title: 'Security as a design input',
      body: 'OIDC, JWTs and role checks belong in the architecture from the start — not bolted on after the demo works.',
    },
    {
      title: 'AI that earns its place',
      body: 'LLM agents become interesting when they are constrained by real tools, clear ownership and a workflow worth improving.',
    },
  ];

  readonly stats: Stat[] = [
    { value: '20', label: 'Certifications' },
    { value: '2', label: 'Flagship microservices systems' },
    { value: '2026', label: 'NASA Space Apps participant' },
  ];
}
