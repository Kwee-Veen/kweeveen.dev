import { BilingualText } from '../../services/language';

export interface Skill {
  name: string; // tech names aren't translated, so a simple string works
  years: number; // total years of experience
  workYears: number; // the professional experience part
}

export interface SkillGroup {
  label: BilingualText;
  skills: Skill[];
}

export interface SkillsContent {
  title: BilingualText;
  legendWork: BilingualText;
  legendProjects: BilingualText;
  yearsUnit: BilingualText;
  groups: SkillGroup[];
}

export const Skills: SkillsContent = {
  title: { en: 'Skills', ja: 'スキル' },
  legendWork: { en: 'Professional', ja: '実務' },
  legendProjects: { en: 'Portfolio projects', ja: '個人開発' },
  yearsUnit: { en: 'y', ja: '年' },
  groups: [
    {
      label: { en: 'Languages', ja: '言語' },
      skills: [
        { name: 'TypeScript', years: 3, workYears: 2 },
        { name: 'C#', years: 2, workYears: 2 },
        { name: 'Dart', years: 1.5, workYears: 0 },
        { name: 'Kotlin', years: 0.75, workYears: 0 },
      ],
    },
    {
      label: { en: 'Frameworks', ja: 'フレームワーク' },
      skills: [
        { name: 'Angular', years: 2.25, workYears: 2 },
        { name: '.NET', years: 2, workYears: 2 },
        { name: 'Flutter', years: 1.5, workYears: 0 },
        { name: 'Node', years: 0.75, workYears: 0 },
        { name: 'Svelte', years: 0.5, workYears: 0 },
        { name: 'Jetpack Compose', years: 0.5, workYears: 0 },
      ],
    },
    {
      label: { en: 'Databases', ja: 'データベース' },
      skills: [
        { name: 'SQL Server', years: 2.25, workYears: 2 },
        { name: 'Hive (Flutter)', years: 1.5, workYears: 0 },
        { name: 'MongoDB', years: 0.5, workYears: 0 },
      ],
    },
    {
      label: { en: 'Tools', ja: 'ツール' },
      skills: [
        { name: 'Claude Code', years: 1, workYears: 0.75 },
        { name: 'Figma', years: 1, workYears: 0.5 },
        { name: 'Copilot', years: 0.75, workYears: 0.75 },
        { name: 'Power Platform', years: 0.5, workYears: 0.5 },
      ],
    },

    {
      label: { en: 'Cloud & DevOps', ja: 'クラウド・DevOps' },
      skills: [
        { name: 'Git', years: 3.25, workYears: 2 },
        { name: 'Azure DevOps', years: 2, workYears: 2 },
        { name: 'Vercel', years: 1.75, workYears: 0 },
        { name: 'IIS', years: 1, workYears: 1 },
        { name: 'AWS', years: 0.5, workYears: 0 },
      ],
    },
  ],
};
