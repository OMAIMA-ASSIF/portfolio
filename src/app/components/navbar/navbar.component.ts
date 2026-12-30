import { Component, ElementRef, HostListener, Input, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

interface NavItem {
  label: string;
  id: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    @let dark = (isDarkMode$ | async);

    <header class="site-nav">
      <div class="container-shell">
        <div class="flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            class="group flex items-center font-sans text-2xl font-bold leading-none tracking-[-0.02em] text-[var(--text)]"
            aria-label="Omaima Assif — back to top"
            (click)="scrollTo('home', $event)"
          >
            <span aria-hidden="true">OA</span><span
              class="inline-block origin-center text-[#9333ea] transition-transform duration-300 group-hover:scale-150 group-focus-visible:scale-150 dark:text-[#ec4899]"
              aria-hidden="true"
            >.</span>
          </a>

          <nav class="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary navigation">
            @for (item of navItems; track item.id) {
              <a
                [href]="'#' + item.id"
                class="nav-link"
                [class.is-active]="activeSection === item.id"
                [attr.aria-current]="activeSection === item.id ? 'location' : null"
                (click)="scrollTo(item.id, $event)"
              >
                {{ item.label }}
              </a>
            }
          </nav>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="icon-button !h-9 !w-9"
              [attr.aria-label]="dark ? 'Switch to light theme' : 'Switch to dark theme'"
              [attr.title]="dark ? 'Switch to light theme' : 'Switch to dark theme'"
              (click)="toggleTheme()"
            >
              @if (dark) {
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              } @else {
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              }
            </button>

            <button
              #menuToggle
              type="button"
              class="icon-button !h-9 !w-9 lg:!hidden"
              [attr.aria-label]="isMenuOpen() ? 'Close navigation menu' : 'Open navigation menu'"
              [attr.aria-expanded]="isMenuOpen()"
              aria-controls="mobile-navigation"
              (click)="isMenuOpen.set(!isMenuOpen())"
            >
              @if (isMenuOpen()) {
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              } @else {
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              }
            </button>
          </div>
        </div>
      </div>

      @if (isMenuOpen()) {
        <div id="mobile-navigation" class="mobile-menu lg:hidden">
          <nav class="container-shell py-2" aria-label="Mobile navigation">
            @for (item of navItems; track item.id) {
              <a
                [href]="'#' + item.id"
                class="mobile-link"
                [class.is-active]="activeSection === item.id"
                [attr.aria-current]="activeSection === item.id ? 'location' : null"
                (click)="scrollTo(item.id, $event)"
              >
                <span>{{ item.label }}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            }
          </nav>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  @Input() activeSection = 'home';

  private readonly themeService = inject(ThemeService);
  readonly isDarkMode$ = this.themeService.darkMode$;
  readonly isMenuOpen = signal(false);

  @ViewChild('menuToggle') private menuToggle?: ElementRef<HTMLButtonElement>;

  readonly navItems: NavItem[] = [
    { label: 'About', id: 'about' },
    { label: 'Expertise', id: 'skills' },
    { label: 'Work', id: 'projects' },
    { label: 'Community', id: 'community' },
    { label: 'Experience', id: 'experience' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' },
  ];

  scrollTo(sectionId: string, event: Event): void {
    event.preventDefault();
    this.isMenuOpen.set(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${sectionId}`);
  }

  toggleTheme(): void {
    this.themeService.toggleDarkMode();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.isMenuOpen()) {
      return;
    }
    this.isMenuOpen.set(false);
    this.menuToggle?.nativeElement.focus();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth >= 1024) {
      this.isMenuOpen.set(false);
    }
  }
}
