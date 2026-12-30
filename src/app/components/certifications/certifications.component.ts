import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeadingComponent } from '../shared/section-heading/section-heading.component';

interface Certification {
  title: string;
  issuer: string;
  filename: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  template: `
    <section id="certifications" class="section-pad section-divider">
      <div class="container-shell">
        <app-section-heading
          before="CERT"
          highlight="IFIC"
          after="ATIONS"
          subtitle="Credentials &amp; continuous"
          subtitleAccent="learning"
          lead="Twenty certifications across cloud, AI, systems and networking — evidence of a habit more than a destination."
        />

        <div id="certifications-grid" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          @for (cert of visibleCertifications(); track cert.filename) {
            <article class="surface-card lift-card flex flex-col p-4 sm:p-5">
              <div class="flex h-20 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-inset)] p-3">
                <img
                  [src]="'/assets/certifs/' + cert.filename"
                  [alt]="cert.title + ' certificate — ' + cert.issuer"
                  loading="lazy"
                  decoding="async"
                  class="max-h-full max-w-full object-contain"
                />
              </div>
              <h3 class="mt-4 text-[0.93rem] font-semibold leading-snug text-[var(--text)]">
                {{ cert.title }}
              </h3>
              <p class="meta-mono mt-1.5">{{ cert.issuer }}</p>
            </article>
          }
        </div>

        <div class="mt-8 flex justify-center">
          <button
            type="button"
            class="btn btn--ghost"
            [attr.aria-expanded]="isExpanded()"
            aria-controls="certifications-grid"
            (click)="toggleExpand()"
          >
            {{ isExpanded() ? 'Show fewer' : 'Show all ' + certifications.length + ' certifications' }}
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="transition-transform duration-300"
              [ngClass]="isExpanded() ? 'rotate-180' : ''"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  `,
})
export class CertificationsComponent {
  readonly isExpanded = signal(false);

  readonly certifications: Certification[] = [
    { title: 'MCP Advanced Topics', issuer: 'Anthropic', filename: 'MCP.PNG' },
    { title: 'System Administration 1', issuer: 'Red Hat', filename: 'System-admin1.PNG' },
    { title: 'System Administration 2', issuer: 'Red Hat', filename: 'System-admin2.PNG' },
    { title: 'Associate AI Engineer', issuer: 'DataCamp', filename: 'aieng.jpg' },
    { title: 'Associate AI Foundations', issuer: 'Oracle', filename: 'aifoundations.jpg' },
    { title: 'Generative AI Professional', issuer: 'Oracle', filename: 'generativeai.jpg' },
    { title: 'AWS Cloud Practitioner', issuer: 'DataCamp', filename: 'aws.PNG' },
    { title: 'C, C++, PHP Bootcamp', issuer: 'Udemy', filename: 'bootcampudemy.jpg' },
    { title: 'CCNA: Introduction to Networks', issuer: 'Cisco', filename: 'ccna.jpg' },
    { title: 'SQL Intermediate', issuer: 'SoloLearn', filename: 'sql.jpg' },
    { title: 'Python 2', issuer: 'Cisco', filename: 'python2.jpg' },
    { title: 'OOP in JavaScript', issuer: 'Coddy', filename: 'oopjs.jpg' },
    { title: 'Modern AI', issuer: 'Cisco', filename: 'modernai.jpg' },
    { title: 'Fundamentals of LLMs', issuer: 'Hugging Face', filename: 'llmhugg.jpg' },
    { title: 'Data Analysis with Python', issuer: 'freeCodeCamp', filename: 'dataAnalysis.jpg' },
    { title: 'Linux Essentials', issuer: 'Cisco', filename: 'linuxEss.jpg' },
    { title: 'NDG Linux Unhatched', issuer: 'Cisco', filename: 'linuxUnh.jpg' },
    { title: 'Productivity & Efficiency', issuer: 'Eduta', filename: 'softskills.jpg' },
    { title: 'Productivity Masterclass', issuer: 'Eduta', filename: 'soft2.jpg' },
    { title: 'English 2 for IT', issuer: 'Cisco', filename: 'english.jpg' },
  ];

  readonly visibleCertifications = computed(() =>
    this.isExpanded() ? this.certifications : this.certifications.slice(0, 8)
  );

  toggleExpand(): void {
    this.isExpanded.update((expanded) => !expanded);
  }
}
