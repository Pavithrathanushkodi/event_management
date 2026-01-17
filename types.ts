
export interface Service {
  id: string;
  name: string;
  category: Category;
  priceRange: string;
  description: string;
  image: string;
}

export enum Category {
  BEAUTY = "Bridal & Beauty",
  DECOR = "Decor & Ambience",
  ENTERTAINMENT = "Entertainment & Traditional",
  CATERING = "Catering & Delicacies",
  LOGISTICS = "Logistics & Essentials",
  PACKAGES = "Gifts & Packages"
}

export interface CartItem extends Service {
  quantity: number;
}
