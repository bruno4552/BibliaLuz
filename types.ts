
export interface Verse {
  number: number;
  text: string;
}

export interface Chapter {
  number: number;
  verses: Verse[];
}

export interface Book {
  name: string;
  testament: 'Old' | 'New';
  chaptersCount: number;
}

export interface DiscipleshipStep {
  id: string;
  title: string;
  description: string;
  content: string;
  icon: string;
  isCompleted: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
