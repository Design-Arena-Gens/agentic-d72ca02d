export type ProductCategory = 'outerwear' | 'tops' | 'bottoms' | 'accessories' | 'footwear';

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  hoverImage?: string;
  description: string;
  category: ProductCategory;
  tags: string[];
  colors: string[];
  sizes: string[];
  badge?: string;
  rating?: number;
}
