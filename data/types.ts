export type Category =
  | "morning"
  | "daily"
  | "love"
  | "night"
  | "flower";

export interface Quote {
  id: number;
  title: string;
  thai: string;
  english: string;
  category: Category;
  tags: string[];
  featured?: boolean;
}
