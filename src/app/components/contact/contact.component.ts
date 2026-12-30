import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import emailjs from '@emailjs/browser';
import { SectionHeadingComponent } from '../shared/section-heading/section-heading.component';

interface ContactLink {
  label: string;
  url: string;
  icon: SafeHtml;
}

interface ProjectType {
  label: string;
  hint: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, SectionHeadingComponent],
  template: `
    <section id="contact" class="section-pad section-divider">
      <div class="container-shell">
        <app-section-heading
          before="CO"
          highlight="NT"
          after="ACT"
          subtitle="Let's build something"
          subtitleAccent="reliable"
          lead="I'm open to PFE internships and backend engineering opportunities. Have a role, a project or a system that needs untangling? Tell me a little about it."
        />

        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-5">
            <p class="meta-mono">Direct lines</p>
            <div class="mt-4 space-y-3">
              <a
                href="mailto:omaima.assif-etu@etu.univh2c.ma"
                class="surface-card surface-card--flat lift-card flex items-center gap-4 p-4"
              >
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                </span>
                <span class="min-w-0">
                  <span class="meta-mono block">Email</span>
                  <span class="mt-0.5 block break-all text-sm font-medium text-[var(--text)]">omaima.assif-etu@etu.univh2c.ma</span>
                </span>
              </a>

              <div class="surface-card surface-card--flat flex items-center gap-4 p-4">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                </span>
                <span>
                  <span class="meta-mono block">Location</span>
                  <span class="mt-0.5 block text-sm font-medium text-[var(--text)]">Casablanca, Morocco</span>
                </span>
              </div>
            </div>

            <div class="mt-8">
              <p class="meta-mono">Find me online</p>
              <div class="mt-3 flex flex-wrap gap-2.5">
                @for (link of socialLinks; track link.label) {
                  <a
                    [href]="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn--ghost btn--sm"
                    [attr.aria-label]="link.label"
                  >
                    <span [innerHTML]="link.icon" class="flex h-4 w-4 items-center justify-center [&>svg]:h-4 [&>svg]:w-4" aria-hidden="true"></span>
                    {{ link.label }}
                  </a>
                }
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            <div class="surface-card p-6 sm:p-8 lg:p-9">
              <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <span class="badge badge--success whitespace-nowrap">
                  <span class="status-dot" aria-hidden="true"></span>
                  Available for new work
                </span>
                <span class="meta-mono whitespace-nowrap">
                  {{ currentStep <= 3 ? 'Step ' + currentStep + ' of 3' : 'Complete' }}
                </span>
              </div>

              <div class="mt-4 grid grid-cols-3 gap-1.5" aria-hidden="true">
                @for (step of steps; track step) {
                  <span
                    class="h-1 rounded-full transition-colors duration-300"
                    [ngClass]="currentStep >= step ? 'bg-[var(--accent-solid)]' : 'bg-[var(--border)]'"
                  ></span>
                }
              </div>

              <ng-container [ngSwitch]="currentStep">
                <div *ngSwitchCase="1" class="mt-7">
                  <p class="eyebrow eyebrow--plain">01 — Your details</p>
                  <h3 class="font-display mt-3 text-[1.65rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)] sm:text-[1.85rem]">
                    Who is reaching out?
                  </h3>

                  <label for="contact-name" class="mt-6 block text-sm font-medium text-[var(--text)]">
                    Name or company
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    class="field mt-2"
                    [(ngModel)]="formData.name"
                    [ngModelOptions]="{ standalone: true }"
                    autocomplete="name"
                    placeholder="e.g. Aïcha Benali / Acme Tech"
                    (keyup.enter)="goToStep2()"
                  />

                  <div class="mt-6 flex justify-end">
                    <button
                      type="button"
                      class="btn btn--primary"
                      [disabled]="!formData.name.trim()"
                      (click)="goToStep2()"
                    >
                      Continue
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </button>
                  </div>
                </div>

                <div *ngSwitchCase="2" class="mt-7">
                  <p class="eyebrow eyebrow--plain">02 — What do you need?</p>
                  <h3 class="font-display mt-3 text-[1.65rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)] sm:text-[1.85rem]">
                    Pick the closest fit
                  </h3>

                  <div class="mt-6 grid gap-3 sm:grid-cols-2">
                    @for (type of projectTypes; track type.label) {
                      <button
                        type="button"
                        class="choice-tile !flex-col !items-start !gap-1.5 !p-4"
                        (click)="selectType(type.label)"
                      >
                        <span class="text-[0.92rem] font-semibold">{{ type.label }}</span>
                        <span class="text-xs font-normal leading-relaxed text-[var(--text-subtle)]">{{ type.hint }}</span>
                      </button>
                    }
                  </div>

                  <div class="mt-6">
                    <button type="button" class="link-underline !text-[0.8rem]" (click)="currentStep = 1">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
                      Back
                    </button>
                  </div>
                </div>

                <div *ngSwitchCase="3" class="mt-7">
                  <p class="eyebrow eyebrow--plain">03 — Your email</p>
                  <h3 class="font-display mt-3 text-[1.65rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)] sm:text-[1.85rem]">
                    Where should I reply?
                  </h3>

                  <label for="contact-email" class="mt-6 block text-sm font-medium text-[var(--text)]">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    class="field mt-2"
                    [(ngModel)]="formData.email"
                    [ngModelOptions]="{ standalone: true }"
                    autocomplete="email"
                    placeholder="you@company.com"
                    (keyup.enter)="submitForm()"
                  />
                  @if (formData.email.length > 0 && !isValidEmail()) {
                    <p class="mt-2 text-xs text-[var(--accent-pink)]">Enter a valid email address.</p>
                  }

                  <div class="mt-5 rounded-xl border border-[var(--border)] bg-[var(--bg-inset)] p-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    <span class="font-semibold text-[var(--text)]">{{ formData.name }}</span>
                    <span class="mx-1.5 opacity-50">·</span>
                    {{ formData.projectType }}
                  </div>

                  @if (errorMessage) {
                    <p class="mt-4 text-sm text-[var(--accent-pink)]" role="alert">{{ errorMessage }}</p>
                  }

                  <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <button type="button" class="link-underline !text-[0.8rem]" (click)="currentStep = 2">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
                      Back
                    </button>
                    <button
                      type="button"
                      class="btn btn--primary"
                      [disabled]="!isValidEmail() || isSending"
                      (click)="submitForm()"
                    >
                      {{ isSending ? 'Sending…' : 'Send message' }}
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                    </button>
                  </div>
                </div>

                <div *ngSwitchCase="4" class="mt-7 flex flex-col items-center py-8 text-center">
                  <span class="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </span>
                  <h3 class="font-display mt-5 text-[1.8rem] font-bold tracking-[-0.025em] text-[var(--text)]">
                    Message sent.
                  </h3>
                  <p class="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
                    Thanks, <strong class="font-semibold text-[var(--text)]">{{ formData.name }}</strong>. I'll get
                    back to you at
                    <span class="font-medium text-[var(--text)]">{{ formData.email }}</span> soon.
                  </p>
                  <button type="button" class="btn btn--ghost mt-6" (click)="restartForm()">
                    Send another message
                  </button>
                </div>
              </ng-container>

              <p class="sr-only" aria-live="polite">{{ statusMessage }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly steps = [1, 2, 3];

  currentStep = 1;
  isSending = false;
  errorMessage = '';
  statusMessage = 'Available for new opportunities';
  formData = { name: '', projectType: '', email: '' };

  readonly projectTypes: ProjectType[] = [
    { label: 'Backend / Microservices', hint: 'Spring Boot, Kafka, APIs, system design' },
    { label: 'Applied AI / RAG', hint: 'LLM agents, retrieval, MCP tools' },
    { label: 'Full-stack product', hint: 'From data model to interface' },
    { label: 'Internship / PFE', hint: 'Backend or software engineering role' },
    { label: 'Other / Consultation', hint: "Let's scope the problem together" },
  ];

  readonly socialLinks: ContactLink[] = [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/omaima-assif-093549295/',
      icon: this.getIcon(`<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>`),
    },
    {
      label: 'GitHub',
      url: 'https://github.com/OMAIMA-ASSIF',
      icon: this.getIcon(`<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>`),
    },
    {
      label: 'Email',
      url: 'mailto:omaima.assif-etu@etu.univh2c.ma',
      icon: this.getIcon(`<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`),
    },
  ];

  goToStep2(): void {
    if (this.formData.name.trim()) {
      this.formData.name = this.formData.name.trim();
      this.currentStep = 2;
    }
  }

  selectType(type: string): void {
    this.formData.projectType = type;
    this.errorMessage = '';
    this.currentStep = 3;
  }

  isValidEmail(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formData.email.trim());
  }

  async submitForm(): Promise<void> {
    if (!this.isValidEmail() || this.isSending || !this.formData.projectType) {
      return;
    }

    this.isSending = true;
    this.errorMessage = '';
    this.statusMessage = 'Sending message…';

    const templateParams = {
      name: this.formData.name,
      email: this.formData.email.trim(),
      message: `Project Type: ${this.formData.projectType}`,
    };

    try {
      await emailjs.send('service_d0xgjpc', 'template_k327507', templateParams, '7PVzR3fS9wi848y4X');
      this.currentStep = 4;
      this.isSending = false;
      this.statusMessage = 'Message sent';
    } catch {
      this.isSending = false;
      this.errorMessage = 'The message could not be sent. Please try again or email me directly.';
      this.statusMessage = 'Message not sent';
    }
  }

  restartForm(): void {
    this.formData = { name: '', projectType: '', email: '' };
    this.errorMessage = '';
    this.statusMessage = 'Available for new opportunities';
    this.currentStep = 1;
  }

  private getIcon(path: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(`
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="display: block;">${path}</svg>
    `);
  }
}
