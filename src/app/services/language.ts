import { Service, signal } from '@angular/core';

export type Lang = 'en' | 'ja'
export type Text = Record<Lang, string>

@Service()
export class Language {
  lang = signal<Lang>(navigator.language.startsWith('ja') ? 'ja' : 'en')
}


