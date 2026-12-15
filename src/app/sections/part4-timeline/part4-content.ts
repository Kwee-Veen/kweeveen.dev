import { BilingualText } from '../../services/language';
import { Education } from '../part6-education/part6-content';
import { TIMELINE_FROM_YEAR } from '../../app.config';

export interface TimelineEntry {
  label: BilingualText;
  organisation: BilingualText;
  startYear: number;
  startMonth: number;
  endYear?: number;
  endMonth?: number;
}

export interface TimelineTrack {
  label: BilingualText;
  entries: TimelineEntry[];
}

export interface TimelineContent {
  title: BilingualText;
  tracks: TimelineTrack[];
}

export const Timeline: TimelineContent = {
  title: { en: 'Timeline', ja: '直近の経歴' },
  tracks: [
    {
      label: { en: 'Work', ja: '職歴' },
      entries: [
        {
          label: { en: 'Software Engineer', ja: 'ソフトウェアエンジニア' },
          organisation: { en: 'Dataworks Ltd.', ja: 'Dataworks Ltd.' },
          startYear: 2024,
          startMonth: 6,
        },
        {
          label: { en: 'Clerical Officer', ja: '事務職員' },
          organisation: { en: 'Morgan McKinley', ja: 'Morgan McKinley' },
          startYear: 2022,
          startMonth: 5,
          endYear: 2024,
          endMonth: 5,
        },
        {
          label: { en: 'Regulatory Affairs', ja: '薬事担当' },
          organisation: { en: 'Boston Scientific', ja: 'Boston Scientific' },
          startYear: 2021,
          startMonth: 6,
          endYear: 2022,
          endMonth: 2,
        },
        {
          label: { en: 'Analytical Chemist', ja: '分析化学者' },
          organisation: { en: 'Almac Sciences', ja: 'Almac Sciences' },
          startYear: 2019,
          startMonth: 7,
          endYear: 2020,
          endMonth: 9,
        },
      ],
    },
    {
      label: { en: 'Education', ja: '学歴' },
      entries: Education.degrees
        .filter((degree) => degree.startYear >= TIMELINE_FROM_YEAR)
        .map((degree) => ({ ...degree, organisation: degree.university })),
    },
  ],
};
