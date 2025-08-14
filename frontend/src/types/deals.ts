export interface Deal {
  id: number;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  location: string;
  duration: string;
  category: string;
  image: string;
  rating: number;
  discount: number;
}

export interface DealsResponse {
  deals: Deal[];
  totalDeals: number;
  totalPages: number;
  currentPage: number;
}