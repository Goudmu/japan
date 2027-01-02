import type { QuizDifficultyLevel } from '../quiz-types';
import type { QuizListeningLine } from '../listening/types';

/**
 * 4 modes of Listening + Image (聴解＋絵) questions:
 * - 'explain_image' : Kondisi 1 — 1 gambar polos tanpa keterangan teks; audio menjelaskan & bertanya -> pilih A/B/C/D.
 * - 'choose_image'  : Kondisi 2 — Audio menjelaskan suatu gambar -> pilih 1 dari 4 kartu gambar polos (A/B/C/D).
 * - 'verify_image'  : Kondisi 3a — 1 gambar polos + pernyataan audio -> pilih Sesuai (⭕) atau Tidak Sesuai (❌).
 * - 'action_result' : Kondisi 3b — Audio memberi instruksi/perubahan -> pilih 1 dari 4 kartu gambar hasil akhir (A/B/C/D).
 */
export type ListeningVisualMode =
  | 'explain_image'
  | 'choose_image'
  | 'verify_image'
  | 'action_result';

export type VisualTone =
  | 'slate'
  | 'indigo'
  | 'sakura'
  | 'emerald'
  | 'amber'
  | 'sky'
  | 'rose'
  | 'violet';

export type PinNumber = '①' | '②' | '③' | '④';

/* ============================================================================
   LABEL-FREE VISUAL SCENE SPECS (100% tanpa keterangan teks JP/ID di gambar)
   ============================================================================ */

export interface LvClockScene {
  kind: 'clock';
  hour: number; // 1..12
  minute: number; // 0..59
  /** Pure visual sky cue (sun / sunset / moon) — no text! */
  sky?: 'morning' | 'noon' | 'evening' | 'night';
  /** Optional second clock for duration/change */
  secondClock?: { hour: number; minute: number };
}

export interface LvSceneObject {
  /** Coordinate in 0..320 x 0..200 viewBox */
  x: number;
  y: number;
  icon: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Optional colored backing circle/badge (pure color, no text) */
  bg?: string;
  /** Optional neutral number pin (① ② ③ ④) for explain_image */
  pin?: PinNumber;
  /** Optional count badge (pure digit e.g. 2, 3) */
  count?: number;
  /** Optional visual arrow/highlight ring */
  highlight?: boolean;
}

export interface LvSpatialScene {
  kind: 'spatial';
  /** Backdrop style (purely visual) */
  backdrop: 'room' | 'desk' | 'table' | 'park' | 'classroom' | 'shop' | 'kitchen' | 'plain';
  /** Optional main anchor furniture/surface in the center */
  surface?: 'desk' | 'table' | 'bed' | 'chair' | 'shelf' | 'box' | 'tray' | 'none';
  objects: LvSceneObject[];
}

export interface LvPersonCardScene {
  kind: 'person';
  /** 1..4 characters side by side (purely visual, optional ①②③④ pins) */
  people: {
    avatar: string; // e.g. '👩', '👨', '👧', '👦', '👴', '👵', '👩‍🏫', '👨‍⚕️'
    shirtColor?: string; // hex color for pure visual shirt/card accent
    accessories?: string[]; // e.g. ['👓', '👒', '🎒', '☂️']
    mood?: string; // e.g. '😊', '🤒', '😴', '🎵'
    height?: 'short' | 'medium' | 'tall';
    pin?: PinNumber;
  }[];
}

export interface LvRouteScene {
  kind: 'route';
  /** Horizontal & vertical road coordinates in 0..320 x 0..200 */
  hRoads: number[];
  vRoads: number[];
  /** Icon-only landmarks (NO text labels!) */
  landmarks: {
    x: number;
    y: number;
    icon: string;
    tone?: VisualTone;
    pin?: PinNumber;
  }[];
  /** Optional start dot */
  start?: { x: number; y: number };
  /** Optional arrow path [[x,y], ...] */
  path?: [number, number][];
}

export interface LvWeatherScene {
  kind: 'weather';
  sky: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'sunset' | 'night';
  /** Temperature bar level: 'cold' | 'cool' | 'warm' | 'hot' (purely visual thermometer) */
  tempLevel?: 'cold' | 'cool' | 'warm' | 'hot';
  hasMountain?: boolean;
  hasRiver?: boolean;
  hasSea?: boolean;
  elements: LvSceneObject[];
}

export interface LvBodyScene {
  kind: 'body';
  mode: 'full' | 'face';
  /** Glowing marker spots on the silhouette/face (NO text!) */
  spots: {
    x: number; // 0..240
    y: number; // 0..200
    pin?: PinNumber;
    pulse?: boolean;
  }[];
}

export interface LvCalendarScene {
  kind: 'calendar';
  /** 1..12 (shown purely as big visual numeral badge, e.g. 10) */
  monthNum: number;
  startWeekday: number; // 0..6
  daysInMonth: number;
  /** Marked dates with icon/color/pin ONLY (no descriptive words) */
  marks: {
    day: number;
    icon?: string;
    tone?: 'sakura' | 'indigo' | 'emerald' | 'amber';
    pin?: PinNumber;
  }[];
}

export interface LvItemsScene {
  kind: 'items';
  layout?: 'grid' | 'row' | 'compare';
  items: {
    icon: string;
    count?: number;
    colorHex?: string; // visual color swatch/background
    scale?: 'sm' | 'md' | 'lg'; // visual size comparison
    crossed?: boolean; // e.g. sold out / not chosen
    pin?: PinNumber;
  }[];
}

export type ListeningVisualScene =
  | LvClockScene
  | LvSpatialScene
  | LvPersonCardScene
  | LvRouteScene
  | LvWeatherScene
  | LvBodyScene
  | LvCalendarScene
  | LvItemsScene;

export interface QuizListeningVisualRaw {
  /** Mode soal listening + gambar */
  mode: ListeningVisualMode;
  /** Judul singkat kategori (ditampilkan sebagai badge kecil, bukan spoiler isi gambar) */
  title: string;
  /** Konteks singkat dalam bahasa Indonesia (tanpa membocorkan jawaban) */
  situation: string;
  /** Baris audio bahasa Jepang (1 baris = monolog/narator, 2+ baris = dialog A/B) */
  lines: QuizListeningLine[];
  /** Pertanyaan singkat dalam bahasa Jepang (dibacakan/ditampilkan sebagai panduan) */
  questionJp: string;
  /** Terjemahan pertanyaan dalam bahasa Indonesia */
  questionId: string;
  /**
   * Gambar utama tanpa keterangan teks:
   * - Wajib ada untuk mode 'explain_image' dan 'verify_image'
   * - Opsional untuk mode 'action_result' (sebagai gambar kondisi awal "Sebelum")
   */
  scene?: ListeningVisualScene;
  /**
   * 4 kartu gambar opsi tanpa teks (khusus mode 'choose_image' dan 'action_result').
   */
  optionScenes?: [
    ListeningVisualScene,
    ListeningVisualScene,
    ListeningVisualScene,
    ListeningVisualScene,
  ];
  /**
   * Label opsi:
   * - Untuk 'explain_image': 4 pilihan teks JP atau pin ('①', '②', '③', '④')
   * - Untuk 'choose_image' & 'action_result': 4 deskripsi singkat (HANYA ditampilkan setelah dijawab sebagai kunci/review!)
   * - Untuk 'verify_image': ['正しい (Sesuai gambar)', 'ちがう (Tidak sesuai)']
   */
  options: string[];
  /** Terjemahan opsi dalam bahasa Indonesia (ditampilkan saat Arti ON atau setelah dijawab) */
  optionsId: string[];
  /** Indeks jawaban benar (0..3 atau 0..1 untuk verify_image) */
  answerIdx: number;
  /** Pembahasan dalam bahasa Indonesia */
  exp: string;
  /** Tingkat kesulitan */
  level: QuizDifficultyLevel;
}
