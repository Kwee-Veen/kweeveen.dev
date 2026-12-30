import { BilingualText } from '../../services/language';
import { Education } from '../part6-education/part6-content';
import { Experience } from '../part5-experience/part5-content';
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
      entries: Experience.jobs.map((job) => ({ ...job, label: job.shortLabel ?? job.label })),
    },
    {
      label: { en: 'Education', ja: '学歴' },
      entries: Education.degrees
        .filter((degree) => degree.startYear >= TIMELINE_FROM_YEAR)
        .map((degree) => ({ ...degree, organisation: degree.university })),
    },
  ],
};
