import type { QuizDifficultyLevel } from '../quiz-types';

export interface ClockSpec {
  kind: 'clock';
  title?: string;
  clocks: {
    hour: number; // 1-12
    minute: number; // 0-59
    label?: string; // e.g. '午前' / 'いま' / 'A' / 'はじまり'
    sublabel?: string; // e.g. 'あさ' / 'よる'
    period?: 'am' | 'pm' | 'morning' | 'evening' | 'night';
  }[];
  caption?: string;
}

export interface CalendarSpec {
  kind: 'calendar';
  monthLabel: string; // e.g. '10月 (じゅうがつ)'
  startWeekday: number; // 0 = Sun (日), 1 = Mon (月), ..., 6 = Sat (土)
  daysInMonth: number;
  highlights: {
    day: number;
    label?: string;
    tone?: 'sakura' | 'indigo' | 'emerald' | 'amber';
    ring?: boolean;
  }[];
  legend?: string[];
}

export interface CityMapBuilding {
  x: number; // 0..400 SVG coordinate
  y: number; // 0..260 SVG coordinate
  w: number;
  h: number;
  label: string; // Japanese label e.g. '駅', '銀行', '①'
  sublabel?: string;
  icon?: string;
  tone?: 'slate' | 'indigo' | 'sakura' | 'emerald' | 'amber' | 'sky';
  highlight?: boolean;
}

export interface CityMapSpec {
  kind: 'city-map';
  title?: string;
  /** Horizontal road Y positions (0..260) */
  hRoads: number[];
  /** Vertical road X positions (0..400) */
  vRoads: number[];
  buildings: CityMapBuilding[];
  /** Optional starting marker */
  startPoint?: { x: number; y: number; label?: string };
  /** Optional polyline path points [[x,y], ...] */
  route?: [number, number][];
  /** Show compass rose (北/南/東/西) */
  showCompass?: boolean;
  /** Optional river or park strip */
  caption?: string;
}

export interface RoomItem {
  x: number; // 0..400
  y: number; // 0..250
  w: number;
  h: number;
  label: string;
  icon?: string;
  tone?: 'slate' | 'indigo' | 'sakura' | 'emerald' | 'amber' | 'sky';
  shape?: 'rect' | 'round';
  highlight?: boolean;
}

export interface RoomPlanSpec {
  kind: 'room-plan';
  title?: string;
  roomLabel?: string;
  /** Optional divider lines [x1, y1, x2, y2] */
  walls?: [number, number, number, number][];
  /** Door position */
  door?: { x: number; y: number; side: 'top' | 'bottom' | 'left' | 'right'; label?: string };
  /** Window position */
  window?: { x: number; y: number; side: 'top' | 'bottom' | 'left' | 'right'; label?: string };
  items: RoomItem[];
  /** Small markers like cat, bag, ball, person, numbered pins */
  markers?: {
    x: number;
    y: number;
    icon?: string;
    label: string;
    tone?: 'sakura' | 'indigo' | 'emerald' | 'amber';
  }[];
  caption?: string;
}

export interface FloorGuideSpec {
  kind: 'floor-guide';
  buildingName: string;
  floors: {
    floor: string; // e.g. '4F', '3F', '2F', '1F', 'B1F'
    items: string[];
    icon?: string;
    highlight?: boolean;
  }[];
  caption?: string;
}

export interface MenuBoardSpec {
  kind: 'menu-board';
  shopName: string;
  subtitle?: string;
  items: {
    icon: string;
    name: string;
    price: string;
    note?: string;
    highlight?: boolean;
  }[];
  footer?: string;
}

export interface TimetableSpec {
  kind: 'timetable';
  title: string;
  columns: string[];
  rows: {
    header: string;
    cells: string[];
    highlightCol?: number;
  }[];
  footer?: string;
}

export interface NoticeBoardSpec {
  kind: 'notice-board';
  badge?: string;
  title: string;
  rows: {
    label: string;
    value: string;
    highlight?: boolean;
  }[];
  note?: string;
}

export interface WeatherMapSpec {
  kind: 'weather-map';
  title: string;
  cities: {
    x: number; // 0..400
    y: number; // 0..240
    name: string;
    weather: 'sunny' | 'rain' | 'cloudy' | 'snow' | 'windy';
    temp: string;
    highlight?: boolean;
  }[];
  caption?: string;
}

export interface BodyDiagramSpec {
  kind: 'body-diagram';
  title: string;
  mode: 'full' | 'face';
  pointers: {
    /** Anchor point on body/face (0..400 x 0..260) */
    targetX: number;
    targetY: number;
    /** Label box position */
    labelX: number;
    labelY: number;
    label: string;
    highlight?: boolean;
  }[];
  caption?: string;
}

export interface PeopleChartSpec {
  kind: 'people-chart';
  title: string;
  layout: 'lineup' | 'family-tree' | 'seating';
  people: {
    id: string;
    name: string;
    sublabel?: string;
    icon: string;
    height?: number; // 1..4 for lineup comparison
    badge?: string;
    highlight?: boolean;
    row?: number; // for family-tree (0=grandparents, 1=parents, 2=kids) or seating
    col?: number;
  }[];
  caption?: string;
}

export interface RouteMapSpec {
  kind: 'route-map';
  lineName: string;
  stations: {
    name: string;
    time?: string;
    fare?: string;
    transfer?: string;
    highlight?: boolean;
    isStart?: boolean;
  }[];
  caption?: string;
}

export interface NatureSceneSpec {
  kind: 'nature-scene';
  title?: string;
  sky: 'sunny' | 'sunset' | 'rainy' | 'cloudy';
  elements: {
    x: number; // 0..400
    y: number; // 0..240
    icon: string;
    label: string;
    size?: 'sm' | 'md' | 'lg';
    highlight?: boolean;
  }[];
  hasMountain?: boolean;
  hasRiver?: boolean;
  hasSea?: boolean;
  caption?: string;
}

export type QuizVisualSpec =
  | ClockSpec
  | CalendarSpec
  | CityMapSpec
  | RoomPlanSpec
  | FloorGuideSpec
  | MenuBoardSpec
  | TimetableSpec
  | NoticeBoardSpec
  | WeatherMapSpec
  | BodyDiagramSpec
  | PeopleChartSpec
  | RouteMapSpec
  | NatureSceneSpec;

export interface QuizVisualRaw {
  /** Kategori visual singkat (mis. 'Jam', 'Peta Kota', 'Denah Kamar') */
  visualTag: string;
  /** Spesifikasi diagram JLPT */
  visual: QuizVisualSpec;
  /** Pertanyaan dalam bahasa Jepang (mendukung furigana klik) */
  questionJp: string;
  /** Terjemahan pertanyaan dalam bahasa Indonesia */
  questionId: string;
  /** 4 pilihan jawaban dalam bahasa Jepang */
  options: [string, string, string, string];
  /** Terjemahan 4 pilihan jawaban dalam bahasa Indonesia */
  optionsId: [string, string, string, string];
  /** Indeks jawaban benar (0..3) */
  answerIdx: number;
  /** Kalimat jawaban lengkap dalam bahasa Jepang (untuk TTS) */
  fullJp: string;
  /** Arti kalimat jawaban dalam bahasa Indonesia */
  artiId: string;
  /** Pembahasan dalam bahasa Indonesia */
  exp: string;
  /** Tingkat kesulitan soal */
  level: QuizDifficultyLevel;
}
