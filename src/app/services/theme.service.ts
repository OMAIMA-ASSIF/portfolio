import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly darkModeSubject = new BehaviorSubject<boolean>(this.getInitialPreference());
  darkMode$: Observable<boolean> = this.darkModeSubject.asObservable();

  constructor() {
    this.applyTheme(this.darkModeSubject.value);
  }

  toggleDarkMode(): void {
    const newMode = !this.darkModeSubject.value;
    this.darkModeSubject.next(newMode);
    try {
      localStorage.setItem('darkMode', newMode.toString());
    } catch {
      // Storage can be unavailable in private browsing; the theme still applies for the session.
    }
    this.applyTheme(newMode);
  }

  isDarkMode(): boolean {
    return this.darkModeSubject.value;
  }

  private getInitialPreference(): boolean {
    try {
      const stored = localStorage.getItem('darkMode');
      if (stored !== null) {
        return stored === 'true';
      }
    } catch {
      // Fall through to the system preference when storage is unavailable.
    }

    return typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  private applyTheme(isDark: boolean): void {
    document.documentElement.classList.toggle('dark', isDark);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#09080f' : '#f5f3ef');
    }
  }
}
