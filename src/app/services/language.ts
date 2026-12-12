import { effect, Service, signal } from '@angular/core';

export type Lang = 'en' | 'ja'
export type BilingualText = Record<Lang, string>

@Service()
export class Language {
  lang = signal<Lang>(this.getLocallySavedLanguage())

  constructor() {
    effect(() => {
      const lang = this.lang();
      document.documentElement.lang = lang;
      localStorage.setItem('lang', lang);
    });
  }

  private getLocallySavedLanguage(): Lang {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'ja') return saved;
    return navigator.language.startsWith('ja') ? 'ja' : 'en';
  }
}


