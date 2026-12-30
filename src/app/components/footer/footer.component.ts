import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="relative z-10 border-t border-[var(--border)] py-10">
      <div class="container-shell">
        <div class="flex flex-col gap-9 lg:flex-row lg:items-start lg:justify-between">
          <div class="max-w-sm">
            <a href="#home" class="inline-flex items-center gap-2.5" aria-label="Omaima Assif — back to top">
              <span
                class="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-violet-700 to-pink-600 text-[12px] font-bold tracking-tight text-white"
                aria-hidden="true"
              >
                OA
              </span>
              <span class="font-display text-[15px] font-bold tracking-[-0.02em] text-[var(--text)]">Omaima Assif</span>
            </a>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              Backend engineering, distributed systems and applied AI — building software that stays reliable when
              reality steps in.
            </p>
          </div>

          <div class="flex flex-wrap gap-x-12 gap-y-7 sm:gap-x-16">
            <div>
              <p class="meta-mono">Explore</p>
              <nav class="mt-3.5 grid gap-2.5 text-sm text-[var(--text-muted)]" aria-label="Footer navigation">
                <a href="#about" class="transition-colors hover:text-[var(--text)]">About</a>
                <a href="#skills" class="transition-colors hover:text-[var(--text)]">Expertise</a>
                <a href="#projects" class="transition-colors hover:text-[var(--text)]">Work</a>
                <a href="#community" class="transition-colors hover:text-[var(--text)]">Community</a>
                <a href="#experience" class="transition-colors hover:text-[var(--text)]">Experience</a>
                <a href="#contact" class="transition-colors hover:text-[var(--text)]">Contact</a>
              </nav>
            </div>

            <div>
              <p class="meta-mono">Elsewhere</p>
              <nav class="mt-3.5 grid gap-2.5 text-sm text-[var(--text-muted)]" aria-label="Social links">
                <a href="https://github.com/OMAIMA-ASSIF" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]">
                  GitHub
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </a>
                <a href="https://www.linkedin.com/in/omaima-assif-093549295/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]">
                  LinkedIn
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </a>
                <a href="mailto:omaima.assif-etu@etu.univh2c.ma" class="transition-colors hover:text-[var(--text)]">Email</a>
              </nav>
            </div>
          </div>
        </div>

        <div class="mt-10 flex flex-col gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-xs text-[var(--text-subtle)]">
            © 2026 Omaima Assif. Built with Angular and Tailwind CSS.
          </p>
          <a href="#home" class="link-underline !text-xs">
            Back to top
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
