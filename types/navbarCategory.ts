export interface Category {
  id: number;
  name: string;
  href: string;
  children?: {
    name: string;
    href: string;
  }[];
}