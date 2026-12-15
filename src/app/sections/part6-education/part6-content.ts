import { BilingualText } from '../../services/language';

export interface Degree {
  label: BilingualText;
  university: BilingualText;
  startYear: number;
  startMonth: number;
  endYear: number;
  endMonth: number;
  result: BilingualText;
  focus: BilingualText;
  highlights: BilingualText;
  modules: BilingualText;
}

export interface EducationContent {
  title: BilingualText;
  highlightsLabel: BilingualText;
  modulesLabel: BilingualText;
  degrees: Degree[];
}

export const Education: EducationContent = {
  title: { en: 'Education', ja: '学歴' },
  highlightsLabel: { en: 'Highlights', ja: '未定' },
  modulesLabel: { en: 'Modules', ja: '未定' },
  degrees: [
    {
      label: { en: 'Computer Science (HDip)', ja: '計算機科学（高等ディプロマ）' },
      university: { en: 'South East Technological University', ja: '南東工科大学' },
      startYear: 2023,
      startMonth: 1,
      endYear: 2025,
      endMonth: 5,
      result: { en: 'First class honours · 86%', ja: '未定' },
      focus: {
        en: 'An accelerated course retraining graduates of other disciplines as software developers.',
        ja: '未定',
      },
      highlights: {
        en: '6-month placement at Dataworks · Studied while working full-time throughout · Red Hat-nominated final year project',
        ja: '未定',
      },
      modules: {
        en: 'Full Stack Development · Mobile Application Development · DevOps',
        ja: '未定',
      },
    },
    {
      label: { en: 'Biomedical Sciences (MSc)', ja: '生物医学（修士）' },
      university: { en: 'University of Galway', ja: 'ゴールウェイ大学' },
      startYear: 2020,
      startMonth: 7,
      endYear: 2022,
      endMonth: 4,
      result: { en: 'First class honours · 77% · ranked 2nd of 30', ja: '未定' },
      focus: {
        en: 'How medical devices and biomaterials work with the human body, geared towards the medical technology industry.',
        ja: '未定',
      },
      highlights: {
        en: '9-month placement at Boston Scientific · Award for best cross-programme team business project',
        ja: '未定',
      },
      modules: {
        en: 'Molecular Medicine · Tissue Engineering · Materials Science & Biomaterials',
        ja: '未定',
      },
    },
    {
      label: { en: 'Chemistry of Pharmaceutical Compounds (BSc Hons)', ja: '未定' },
      university: { en: 'University College Cork', ja: '未定' },
      startYear: 2011,
      startMonth: 9,
      endYear: 2015,
      endMonth: 5,
      result: { en: 'First class honours · 70% · ranked 4th of 19', ja: '未定' },
      focus: {
        en: 'The chemistry of medicines: how drug molecules are designed, made and tested.',
        ja: '未定',
      },
      highlights: {
        en: '4-month placement at Almac Sciences · Final year research project synthesising novel molecules',
        ja: '未定',
      },
      modules: {
        en: 'Drug Design & Development · Advanced Pharmaceutical Chemistry · Applied Pharmacology & Toxicology',
        ja: '未定',
      },
    },
  ],
};
