import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly storageKey = 'portfolio-theme';

  private readonly _theme = signal<ThemeMode>(this.getInitialTheme());

  readonly theme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');

  constructor() {
    this.applyThemeClass(this._theme());

    effect(() => {
      const currentTheme = this._theme();
      this.applyThemeClass(currentTheme);

      if (this.isBrowser && typeof localStorage !== 'undefined') {
        localStorage.setItem(this.storageKey, currentTheme);
      }
    });
  }

  toggleTheme(): void {
    this._theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  setTheme(mode: ThemeMode): void {
    this._theme.set(mode);
  }

  private getInitialTheme(): ThemeMode {
    if (!this.isBrowser) {
      return 'dark';
    }

    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem(this.storageKey);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    }

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    return 'dark';
  }

  private applyThemeClass(mode: ThemeMode): void {
    if (!this.isBrowser) {
      return;
    }

    const htmlElement = this.document.documentElement;
    if (mode === 'dark') {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }
  }
}
