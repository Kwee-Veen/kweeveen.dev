import { BilingualText, Lang } from '../../services/language';

export interface ContactContent {
  title: BilingualText;
  cvs: Record<Lang, { label: string; href: string }[]>;
  email: { copied: BilingualText; user: string; domain: string };
  links: { label: string; href: string; icon: string }[];
}

export const Contact: ContactContent = {
  title: { en: 'CV & Contact', ja: '応募書類・連絡先' },
  cvs: {
    en: [{ label: 'Download CV', href: '/api/cv-service?type=english' }],
    ja: [
      { label: '履歴書をダウンロード', href: '/api/cv-service?type=rirekisho' },
      { label: '職務経歴書をダウンロード', href: '/api/cv-service?type=shokumukeirekisho' },
    ],
  },

  // addresses are kept in two parts so simple web scrapers can't find it
  email: {
    copied: { en: 'Copied', ja: 'コピーしました' },
    user: 'contact',
    domain: 'kweeveen.dev',
  },
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/caoimhin-arnott/', icon: 'icons/linkedin.png' },
    { label: 'GitHub', href: 'https://github.com/Kwee-Veen', icon: 'icons/github.png' },
  ],
};