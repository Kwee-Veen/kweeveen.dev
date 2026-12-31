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
  highlightsLabel: { en: 'Highlights: ', ja: '主な実績：' },
  modulesLabel: { en: 'Modules: ', ja: '主な履修科目：' },
  degrees: [
    {
      label: { en: 'Computer Science (HDip)', ja: '高等ディプロマ（計算機科学）' },
      university: { en: 'South East Technological University', ja: '南東工科大学（SETU）' },
      startYear: 2023,
      startMonth: 1,
      endYear: 2025,
      endMonth: 5,
      result: { en: 'First class honours · 86%', ja: '最上位評価（86%）' },
      focus: {
        en: 'An accelerated course retraining graduates of other disciplines as software developers.',
        ja: '他分野の学士号取得者を対象とした、ソフトウェア開発者養成課程（学士レベル）。',
      },
      highlights: {
        en: '6-month placement at Dataworks · Studied while working full-time throughout · Shortlisted (top 5) for the Red Hat-sponsored best final year project award',
        ja: 'Dataworksでの6ヶ月のインターンシップ／在学中は常にフルタイム勤務と両立／Red Hat協賛の最優秀卒業プロジェクト賞で最終候補5名に選出',
      },
      modules: {
        en: 'Full Stack Development · Mobile Application Development · DevOps',
        ja: 'フルスタック開発／モバイルアプリ開発／DevOps',
      },
    },
    {
      label: { en: 'Biomedical Sciences (MSc)', ja: '修士（生物医学）' },
      university: { en: 'University of Galway', ja: 'ゴールウェイ大学（UG）' },
      startYear: 2020,
      startMonth: 9,
      endYear: 2022,
      endMonth: 4,
      result: { en: 'First class honours · 77% · ranked 2nd of 30', ja: '最上位評価（77%）・30人中2位' },
      focus: {
        en: 'How medical devices and biomaterials work with the human body, geared towards the medical technology industry.',
        ja: '医療機器や生体材料と人体との関わりを学ぶ、医療機器業界を見据えた課程。',
      },
      highlights: {
        en: '9-month placement at Boston Scientific · Award for best cross-programme team business project',
        ja: 'Boston Scientificでの9ヶ月のインターンシップ／複数学科合同のチームビジネスプロジェクトで最優秀賞を受賞',
      },
      modules: {
        en: 'Molecular Medicine · Tissue Engineering · Materials Science & Biomaterials',
        ja: '分子医学／組織工学／材料科学・生体材料',
      },
    },
    {
      label: { en: 'Chemistry of Pharmaceutical Compounds (BSc Hons)', ja: '学士（医薬品化学）' },
      university: { en: 'University College Cork', ja: 'コーク大学（UCC）' },
      startYear: 2011,
      startMonth: 9,
      endYear: 2015,
      endMonth: 5,
      result: { en: 'First class honours · 70% · ranked 4th of 19', ja: '最上位評価（70%）・19人中4位' },
      focus: {
        en: 'The chemistry of medicines: how drug molecules are designed, made and tested.',
        ja: '医薬品分子の設計・合成・評価を中心に、創薬化学を学ぶ課程。',
      },
      highlights: {
        en: '4-month placement at Almac Sciences · Final year research project synthesising novel molecules',
        ja: 'Almac Sciencesでの4ヶ月のインターンシップ／卒業研究で新規化合物を合成',
      },
      modules: {
        en: 'Drug Design & Development · Advanced Pharmaceutical Chemistry · Applied Pharmacology & Toxicology',
        ja: '医薬品設計・開発／医薬品化学特論／応用薬理学・毒性学',
      },
    },
  ],
};
