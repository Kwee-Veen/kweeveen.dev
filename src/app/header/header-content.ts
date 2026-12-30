import { BilingualText } from '../services/language';

export interface NavigationInterface {
  id: string; 
  label: BilingualText
}

export const NavigationContent: NavigationInterface[] = [
  { id: 'summary',    label: { en: 'Summary',      ja: '概要' } },
  { id: 'skills',     label: { en: 'Skills',       ja: 'スキル' } },
  { id: 'projects',   label: { en: 'Projects',     ja: 'プロジェクト' } },
  { id: 'timeline',   label: { en: 'Timeline',     ja: '経歴' } },
  { id: 'experience', label: { en: 'Experience',   ja: '職歴' } },
  { id: 'education',  label: { en: 'Education',    ja: '学歴' } },
  { id: 'contact',    label: { en: 'CV & Contact', ja: '応募書類・連絡先' } },
];