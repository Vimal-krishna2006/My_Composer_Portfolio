export type PageId = "home" | "works" | "enquire" | "about";

export interface Piece {
  number: string;
  title: string;
  type: string;
  year: string;
  duration: string;
  description: string;
  note: string;
  arc: string;
  language: string;
  /** Key in config/images.ts → workImages */
  image: string;
  /** Optional preview file (e.g. "/audio/letters-at-dusk.mp3"). Without it, playback is simulated. */
  audio?: string;
}
