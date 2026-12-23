import type { EvidenceSlot } from './case';
import type { GiftContent } from '../components/GiftParcel';
import type { Lead } from './chapter1';

/** Kapitel II (24.12.2026) – entspricht CHAPTERS[1] in case.ts. */
export const CHAPTER2 = {
  id: 'fortsetzung',
  code: 'KAP-II',
  numeral: 'II',
  title: 'Die falsche Fährte',
  intro: [
    'Bericht 041 ist widerlegt. Quinn verließ das Geschenkarchiv um 20:27 Uhr, das angebliche Beweisfoto entstand erst um 20:32 Uhr. Wen es tatsächlich zeigt, ist offen.',
    'Inzwischen hat die Technische Abteilung die Originalaufnahme der Kamera G-04 sichergestellt. Und im Postausgang ist eine verschlüsselte Mitteilung aufgetaucht, abgesetzt unter der Kennung W-17.',
    'Ermittlerin ANNA: Klären Sie, wer auf der Aufnahme zu sehen ist und wer hinter der Kennung W-17 steht.',
  ],
  profile: {
    label: 'Stand der Ermittlungen',
    name: 'Lage am 21.12.',
    status: 'Offen',
    rows: [
      ['Quinn', 'Zuletzt erfasst um 20:27 Uhr, Ausgang Geschenkarchiv'],
      ['Alarm', '20:30 Uhr, Haupteingang'],
      ['Beweisfoto', 'Aufgenommen 20:32 Uhr, Zeitstempel 20:24 Uhr'],
      ['Bericht 041', 'Fünf Angaben verfälscht, Kennung W-17'],
      ['Goldener Umschlag', 'Verbleib unbekannt'],
    ] as [string, string][],
    confidential: 'Quelle: Kapitel I · BW-01',
  },
};

/**
 * Nachricht zur persönlichen Geschenkübergabe nach Kapitel II.
 * Der Code ist öffentlich einsehbar: hier nie verraten, was das Geschenk ist.
 */
export const CHAPTER2_GIFT: GiftContent = {
  id: 'k2-geschenk',
  code: 'Asservat 24/12-II',
  release: 'Zur Übergabe freigegeben',
  celebration: 'snow',
  paragraphs: [
    'Frohe Weihnachten, Ermittlerin.',
    'Ein Ausweis im Spiegel und eine Nachricht, verschlüsselt mit dem Schlüssel des Fälschers selbst: Du hast beides geknackt. Für die Leute hinter W-17 wird es langsam eng.',
    'Auch heute wurde etwas für dich hinterlegt. Die Übergabe erfolgt wie beim letzten Mal persönlich: Dein Kontaktmann wartet schon.',
  ],
};

/** Beweismittel von Kapitel II. BW-03 wird erst nach BW-02 freigegeben. */
export const CHAPTER2_EVIDENCE: EvidenceSlot[] = [
  { id: 'k2-bw02', code: 'BW-02', title: 'Die Aufnahme von 20:32', puzzleId: 'k2-bw02' },
  { id: 'k2-bw03', code: 'BW-03', title: 'Die Hausmitteilung', puzzleId: 'k2-bw03', requires: 'k2-bw02' },
];

/** Offene Spuren aus Kapitel II. */
export const CHAPTER2_LEADS: Lead[] = [
  {
    id: 'ausweis-7138',
    code: '7138',
    label: 'Dienstausweis',
    detail: 'Person auf der Aufnahme von 20:32. Hat das Fach der goldenen Wunschliste durchsucht. Inhaber unbekannt.',
    source: 'k2-bw02',
    sourceCode: 'BW-02',
    update: {
      source: 'k2-bw03',
      sourceCode: 'BW-03',
      detail: 'Person auf der Aufnahme von 20:32, Ausweis der Poststelle. Hat das Fach der goldenen Wunschliste durchsucht. Inhaber unbekannt.',
    },
  },
  {
    id: 'quinn',
    code: 'Q.',
    label: 'Quinn',
    detail: '„Q. ist sicher draußen.“ Verbleib weiterhin ungeklärt, ebenso der des goldenen Umschlags.',
    source: 'k2-bw03',
    sourceCode: 'BW-03',
  },
];
