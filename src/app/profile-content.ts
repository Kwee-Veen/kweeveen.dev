import { BilingualText } from "./services/language";

export interface ProfileInterface {
  name: BilingualText;
  jobTitle: BilingualText;
}

export const ProfileContent: ProfileInterface = { 
  name: { en: 'Caoimhín Arnott', ja: 'アルノット・クイリーン' },
  jobTitle: { en: 'Software Engineer', ja: 'ソフトウェアエンジニア' },
};