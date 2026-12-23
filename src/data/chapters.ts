import type { EvidenceSlot } from './case';
import type { GiftContent } from '../components/GiftParcel';
import type { ViewId } from '../hooks/useView';
import { CHAPTER1, CHAPTER1_EVIDENCE, CHAPTER1_GIFT } from './chapter1';
import { CHAPTER2, CHAPTER2_EVIDENCE, CHAPTER2_GIFT } from './chapter2';

/** Spielbarer Inhalt eines Ermittlungsabschnitts. `id` verweist auf CHAPTERS in case.ts. */
export interface ChapterContent {
  id: string;
  view: ViewId;
  code: string;
  numeral: string;
  title: string;
  intro: string[];
  profile: {
    label: string;
    name: string;
    status: string;
    rows: [string, string][];
    confidential: string;
    /** Bildunterschrift; nur dann wird Quinns Zeichnung gezeigt. */
    portrait?: string;
  };
  evidence: EvidenceSlot[];
  gift: GiftContent;
  /** Hinweis im Abschlussbereich auf das Päckchen in der Übersicht. */
  giftNote: string;
}

export const CHAPTER_CONTENTS: ChapterContent[] = [
  { ...CHAPTER1, view: 'kapitel-1', evidence: CHAPTER1_EVIDENCE, gift: CHAPTER1_GIFT, giftNote: 'Für Sie wurde ein Asservat hinterlegt.' },
  { ...CHAPTER2, view: 'kapitel-2', evidence: CHAPTER2_EVIDENCE, gift: CHAPTER2_GIFT, giftNote: 'Für Sie wurde ein weiteres Asservat hinterlegt.' },
];

export const chapterContent = (view: ViewId) => CHAPTER_CONTENTS.find((c) => c.view === view);
