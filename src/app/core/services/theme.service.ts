import { Injectable, signal, computed, effect } from '@angular/core';

const STORAGE_KEY = 'theme_preference';
const DARK_CLASS  = 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  // Rehydrate from localStorage on startup
  private readonly _isDark = signal<boolean>(
    localStorage.getItem(STORAGE_KEY) === 'dark'
  );

  readonly isDark   = this._isDark.asReadonly();
  readonly icon     = computed(() => this._isDark() ? 'pi pi-sun' : 'pi pi-moon');
  readonly tooltip  = computed(() => this._isDark() ? 'Switch to Light' : 'Switch to Dark');

  constructor() {
    // Apply class immediately on startup
    this.applyTheme(this._isDark());

    // React to every future change
    effect(() => {
      this.applyTheme(this._isDark());
    });
  }

  toggle(): void {
    this._isDark.update(v => !v);
    localStorage.setItem(STORAGE_KEY, this._isDark() ? 'dark' : 'light');
  }

  private applyTheme(dark: boolean): void {
    const html = document.documentElement;
    if (dark) {
      html.classList.add(DARK_CLASS);
    } else {
      html.classList.remove(DARK_CLASS);
    }
  }
}