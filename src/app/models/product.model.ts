export interface Product {
  id: string;
  name: string;
  categoryId: number;   // changed from category: string
  price: number;
  description: string;
  imageurl: string;
}

