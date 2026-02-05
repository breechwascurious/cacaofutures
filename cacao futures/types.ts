
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface Speaker {
  name: string;
  subtext: string;
  image: string;
}

export interface OutcomePoint {
  title: string;
  desc: string;
}

export interface TeamSection {
  name: string;
  images: string[];
  extraImage?: string;
  extraImages?: string[];
  extraThumbnail?: string;
  extraVideo?: string;
  extraLink?: string;
  extraTitle?: string;
  extraDescription?: string;
  extraVideoLinks?: string[];
}

export interface AwardItem {
  title: string;
  description: string;
  image: string;
}

export interface Artist {
  id: string;
  name: string;
  genre: string;
  image: string;
  day: string;
  description: string;
  introduction?: string;
  location?: string;
  outcome?: string;
  outcomeImage?: string;
  outcomePoints?: OutcomePoint[];
  gallery?: string[];
  extendedGallery?: string[];
  speakers?: Speaker[];
  takeaways?: string[];
  teams?: TeamSection[];
  awards?: AwardItem[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  LINEUP = 'lineup',
  EXPERIENCE = 'experience',
  TICKETS = 'tickets',
}
