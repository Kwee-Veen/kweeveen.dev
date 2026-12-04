import { Text } from '../services/language';

export const NavigationContent: { id: string; label: Text }[] = [
  { id: 'summary',    label: { en: 'Summary',      ja: '概要' } },
  { id: 'skills',     label: { en: 'Skills',       ja: 'スキル' } },
  { id: 'projects',   label: { en: 'Projects',     ja: 'プロジェクト' } },
  { id: 'experience', label: { en: 'Experience',   ja: '職歴' } },
  { id: 'education',  label: { en: 'Education',    ja: '学歴' } },
  { id: 'contact',    label: { en: 'CV & Contact', ja: '履歴書・連絡先' } },
];