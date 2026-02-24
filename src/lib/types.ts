export interface Address {
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  [key: string]: unknown;
}

export interface Company {
  name: string;
  title?: string;
  department?: string;
  address?: Address;
}

export interface Hair {
  color?: string;
  type?: string;
  [key: string]: unknown;
}

export interface Bank {
  cardExpire?: string;
  cardNumber?: string;
  cardType?: string;
  currency?: string;
  iban?: string;
  [key: string]: unknown;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age?: number;
  gender: string;
  email: string;
  phone: string;
  username?: string;
  birthDate?: string;
  bloodGroup?: string;
  height?: number;
  weight?: number;
  eyeColor?: string;
  hair?: Hair;
  address?: Address;
  ip?: string;
  macAddress?: string;
  university?: string;
  bank?: Bank;
  company: Company;
  image?: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}
