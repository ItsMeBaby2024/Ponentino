export type Dimension = 'E/I' | 'S/N' | 'T/F' | 'J/P';
export type MBTIType = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type MoodType = 'Fresh' | 'Bitter' | 'Fruity' | 'Elegant';

export interface Question {
  id: string;
  text: string;
  textZh?: string;
  dimension: Dimension;
  agree: MBTIType;
  disagree: MBTIType;
}

export interface Drink {
  mbti: string; // e.g. 'ESTJ'
  name: string;
  nameZh?: string;
  category: 'cocktail' | 'mocktail';
  style: 'sparkling' | 'non-sparkling';
  abv: string; // e.g. '5.7%'
  ingredients: string[]; // e.g. ['elderflower and rosemary syrup 15 ml', 'lemon juice 10 ml', ...]
  ingredientsZh?: string[];
  tasteProfile: string; // e.g. 'floral, herbal, lightly citrusy, refreshing'
  tasteProfileZh?: string;
  intro: string; // short matching personality intro
  introZh?: string;
  pairing: string[]; // e.g. ['antipasti', 'burrata', 'prosciutto']
  pairingZh?: string[];
  machineSlots: number[]; // e.g. [10, 12]
  virtualTopUp: string; // e.g. 'V1 Prosecco, V2 soda water'
  menuDescription: string;
  menuDescriptionZh?: string;
  imagePrompt: string;
  colorPalette: {
    primary: string; // hex or tailwind class
    secondary: string;
    accent: string;
    gradient: string; // tailwind gradient from-to class
    text: string;
  };
  isAlternate?: boolean; // shown as "you might also like", never the primary quiz match
  translationKey?: string; // key into drinksTranslations when it differs from mbti
}

export interface FlavourProfile {
  sour: number;      // 0-1
  sweet: number;     // 0-1
  bitter: number;    // 0-1
  fruity: number;    // 0-1
  herbal: number;    // 0-1
  refreshing: number;// 0-1
  complex: number;   // 0-1 layered/botanical depth
}

export interface AnswerRecord {
  agreed: boolean;
  duration: number; // in seconds
}

export interface QuizState {
  currentStep: 'landing' | 'mood' | 'tutorial' | 'quiz' | 'result';
  selectedMood: MoodType | null;
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<string, AnswerRecord>; // questionId -> agreed & duration
  resultMBTI: string | null;
  matchedDrink: Drink | null;
}
