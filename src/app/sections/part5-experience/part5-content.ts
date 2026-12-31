import { BilingualText } from '../../services/language';

// the timeline's 'work' track reads these jobs directly
export interface Job {
  label: BilingualText;
  shortLabel?: BilingualText; // for the timeline bar (the role title might otherwise be too long to fit)
  organisation: BilingualText;
  location: BilingualText;
  startYear: number;
  startMonth: number;
  endYear?: number;
  endMonth?: number;
  summary: BilingualText;
  highlights: BilingualText[];
}

export interface ExperienceContent {
  title: BilingualText;
  present: BilingualText;
  jobs: Job[];
}

export const Experience: ExperienceContent = {
  title: { en: 'Experience', ja: '職歴' },
  present: { en: 'Present', ja: '現在' },
  jobs: [
    {
      label: { en: 'Software Engineer', ja: 'ソフトウェアエンジニア' },
      organisation: { en: 'Dataworks Ltd.', ja: 'Dataworks Ltd.' },
      location: { en: 'Waterford, Ireland (remote)', ja: 'アイルランド・ウォーターフォード（リモート）' },
      startYear: 2024,
      startMonth: 6,
      summary: {
        en: 'Full-stack developer on the development team, building Angular, .NET and SQL Server apps for life science clients.',
        ja: '開発チームに所属し、ライフサイエンス業界のクライアント向けアプリをフルスタック開発（Angular、.NET、SQL Server）。',
      },
      highlights: [
        {
          en: 'Developed client apps end to end, including a GMP system for a medical device client as sole developer, working with our validation team.',
          ja: 'クライアント向けアプリを一貫して開発。医療機器クライアント向けGMPシステムは単独で担当し、バリデーションチームと連携',
        },
        {
          en: 'Delivered several Power Platform apps for pharma clients, with approval workflows and Power BI reporting.',
          ja: '製薬クライアント向けに、承認フローやPower BIレポートを備えたPower Platformアプリを複数開発',
        },
        {
          en: 'Rebuilt the timesheet system, extended change control, finance and SDLC systems, and handled IIS test deployments and AI automations.',
          ja: '社内のタイムシートを再構築し、変更管理・財務・SDLC管理システムを改修。IIS検証環境へのデプロイとAI自動化も担当',
        }
      ],
    },
    {
      label: { en: 'Clerical Officer', ja: '事務職員' },
      organisation: { en: 'Morgan McKinley', ja: 'Morgan McKinley' },
      location: { en: 'Cork, Ireland', ja: 'アイルランド・コーク' },
      startYear: 2022,
      startMonth: 5,
      endYear: 2024,
      endMonth: 5,
      summary: {
        en: 'Administrative contracts, mainly coordinating staffing and recruitment at Cork University Maternity Hospital.',
        ja: '事務職として、主にコーク大学産科病院の人事部で人員手配と採用業務を担当。',
      },
      highlights: [
        {
          en: 'Worked full-time alongside the HDip in Computer Science.',
          ja: '計算機科学の高等ディプロマ課程と並行してフルタイムで勤務',
        },
        {
          en: 'Booked all agency staff for nursing and midwifery, working daily with senior managers and staffing agencies to fill rota gaps.',
          ja: '看護・助産部門の派遣スタッフ手配を一手に担い、管理職や派遣会社と日々連携して欠員を補充',
        },
        {
          en: 'Coordinated recruitment interviews for hospital posts, and handled the paperwork and SAP records.',
          ja: '院内ポストの採用面接を調整し、関連する人事書類とSAP上の記録を管理',
        }
      ],
    },
    {
      label: { en: 'Regulatory Affairs Co-Op', ja: '薬事担当（インターン）' },
      shortLabel: { en: 'Regulatory Affairs', ja: '薬事担当' },
      organisation: { en: 'Boston Scientific', ja: 'Boston Scientific' },
      location: { en: 'Cork, Ireland', ja: 'アイルランド・コーク' },
      startYear: 2021,
      startMonth: 6,
      endYear: 2022,
      endMonth: 2,
      summary: {
        en: 'MSc placement assessing medical device data for regulatory impact.',
        ja: '修士課程のインターンシップとして、医療機器データの薬事的影響を評価。',
      },
      highlights: [
        {
          en: 'Coordinated cross-functional device reviews in the Peripheral Interventions division, and supported a site-wide notified body audit.',
          ja: '末梢血管治療部門で部門横断の機器レビューを取りまとめ、拠点全体の認証機関監査を支援',
        },
        {
          en: 'Authored a Class III medical device annual report to the US FDA.',
          ja: 'クラスIII医療機器の米国FDA向け年次報告書を作成',
        }

      ],
    },
    {
      label: { en: 'Analytical Chemist', ja: '分析化学者' },
      organisation: { en: 'Almac Sciences', ja: 'Almac Sciences' },
      location: { en: 'Craigavon, Northern Ireland', ja: '英国・北アイルランド' },
      startYear: 2019,
      startMonth: 7,
      endYear: 2020,
      endMonth: 9,
      summary: {
        en: 'Hands-on lab R&D for external clients, studying the crystal properties of drug compounds.',
        ja: '社外クライアント向けに、医薬品化合物の結晶特性に関する実験研究を担当。',
      },
      highlights: [
        {
          en: 'Screened and characterised crystal forms and salts using PXRD, DSC, TGA, NMR and microscopy.',
          ja: 'PXRD、DSC、TGA、NMR、顕微鏡などを用いて、結晶形・塩の探索と評価を実施',
        },
        {
          en: 'Wrote, reviewed and communicated research reports to clients.',
          ja: 'クライアント向け研究報告書の作成・レビュー・説明を担当',
        },
        {
          en: "Named inventor on a Japanese client's herbicide patent, granted in Japan and Europe (JP6920572, EP4053125).",
          ja: '日本企業の除草剤に関する特許の共同発明者（日本・欧州で特許成立：特許第6920572号、EP4053125）',
        },
      ],
    },
  ],
};
