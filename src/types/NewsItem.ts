// types/NewsItem.ts
export interface NewsItem {
  id: number;
  title: string;
  desc: string;
  img: string;
  category: string;
  categoryColor: string;
  author: string;
  date: string;// Make required for consistency
}