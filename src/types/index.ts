export type Category = '한식' | '일식' | '중식' | '양식' | '분식' | '야식' | '디저트' | '카페' | '이색요리';
export type Situation = '혼밥' | '친구랑' | '데이트' | '야근 후' | '집에서' | '배달' | '회사 점심';
export type Spiciness = '안 매움' | '살짝 매움' | '매움' | '아주 매움';
export type Mood = '피곤함' | '신남' | '우울함' | '배고픔' | '가볕게 먹고 싶음' | '든든하게 먹고 싶음';

export interface Recommendation {
  menu: string;
  category: Category;
  reason: string;
  satisfaction: number;
  side: string;
  comment: string;
}

export interface Selections {
  category: Category | null;
  situation: Situation | null;
  spiciness: Spiciness | null;
  mood: Mood | null;
}
