/**
 * QuickBite repository layer
 * --------------------------
 * Backend-ready API. Swap the in-memory implementations for `fetch('/api/...')`
 * (Next.js / Express / Mongo) without touching any UI component.
 *
 * Schemas mirror the Mongoose Product & Restaurant models:
 *   Product:    { id, name, price, image, category, description, rating, stock }
 *   Restaurant: { id, name, image, cuisine, rating, deliveryTime, priceRange }
 */
import burger from "@/assets/burger.png";
import pizza from "@/assets/pizza.png";
import drink from "@/assets/drink.png";
import fries from "@/assets/fries.png";
import dessert from "@/assets/dessert.png";
import sushi from "@/assets/sushi.png";
import tacos from "@/assets/tacos.png";
import r1 from "@/assets/restaurant1.jpg";
import r2 from "@/assets/restaurant2.jpg";
import r3 from "@/assets/restaurant3.jpg";
import r4 from "@/assets/restaurant4.jpg";

export type Category = "All" | "Burgers" | "Pizza" | "Drinks" | "Desserts" | "Sushi" | "Tacos";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: Exclude<Category, "All">;
  description: string;
  rating: number;
  stock: number;
  restaurantId: string;
}

/** Backwards-compat alias for the previous type name. */
export type FoodItem = Product;

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  priceRange: "$" | "$$" | "$$$";
}

export const categories: Category[] = ["All", "Burgers", "Pizza", "Sushi", "Tacos", "Drinks", "Desserts"];

// ---------- Seed data (would live in MongoDB in production) ----------

const restaurantsDB: Restaurant[] = [
  { id: "r1", name: "The Hungry Bistro", image: r1, rating: 4.8, deliveryTime: "20–30 min", cuisine: "American · Burgers", priceRange: "$$" },
  { id: "r2", name: "Forno Napoletano", image: r2, rating: 4.9, deliveryTime: "25–35 min", cuisine: "Italian · Pizza", priceRange: "$$" },
  { id: "r3", name: "Sakura Sushi Bar", image: r3, rating: 4.7, deliveryTime: "30–40 min", cuisine: "Japanese · Sushi", priceRange: "$$$" },
  { id: "r4", name: "El Camino Tacos", image: r4, rating: 4.6, deliveryTime: "15–25 min", cuisine: "Mexican · Street Food", priceRange: "$" },
];

const productsDB: Product[] = [
  { id: "f1", name: "Classic Cheeseburger", price: 8.99, image: burger, category: "Burgers", restaurantId: "r1", description: "Juicy beef patty, melted cheddar, fresh lettuce.", rating: 4.8, stock: 25 },
  { id: "f2", name: "Pepperoni Pizza", price: 12.5, image: pizza, category: "Pizza", restaurantId: "r2", description: "Wood-fired crust, mozzarella, basil & pepperoni.", rating: 4.9, stock: 18 },
  { id: "f3", name: "Salmon Avocado Roll", price: 14.0, image: sushi, category: "Sushi", restaurantId: "r3", description: "Fresh salmon, ripe avocado, sushi rice.", rating: 4.7, stock: 14 },
  { id: "f4", name: "Carne Asada Tacos", price: 9.75, image: tacos, category: "Tacos", restaurantId: "r4", description: "Grilled steak, cilantro, lime, soft tortilla.", rating: 4.6, stock: 30 },
  { id: "f5", name: "Golden Fries", price: 4.5, image: fries, category: "Burgers", restaurantId: "r1", description: "Crispy hand-cut fries with sea salt.", rating: 4.5, stock: 40 },
  { id: "f6", name: "Citrus Orange Fizz", price: 3.25, image: drink, category: "Drinks", restaurantId: "r1", description: "Sparkling orange refresher over ice.", rating: 4.4, stock: 60 },
  { id: "f7", name: "Molten Lava Cake", price: 6.99, image: dessert, category: "Desserts", restaurantId: "r2", description: "Warm chocolate cake with vanilla ice cream.", rating: 4.9, stock: 12 },
  { id: "f8", name: "Margherita Classica", price: 11.0, image: pizza, category: "Pizza", restaurantId: "r2", description: "San Marzano tomato, fior di latte, basil.", rating: 4.8, stock: 20 },
];

// ---------- Repository API (async, backend-ready) ----------

const fakeLatency = <T,>(data: T, ms = 250): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

export const getRestaurants = (): Promise<Restaurant[]> => fakeLatency(restaurantsDB);
export const getRestaurantById = (id: string): Promise<Restaurant | undefined> =>
  fakeLatency(restaurantsDB.find((r) => r.id === id));

export const getProducts = (filters?: { category?: Category; restaurantId?: string }): Promise<Product[]> => {
  let list = productsDB;
  if (filters?.category && filters.category !== "All") list = list.filter((p) => p.category === filters.category);
  if (filters?.restaurantId) list = list.filter((p) => p.restaurantId === filters.restaurantId);
  return fakeLatency(list);
};

export const getProductById = (id: string): Promise<Product | undefined> =>
  fakeLatency(productsDB.find((p) => p.id === id));

/** Convenience join used by some UI cards. */
export const getProductWithRestaurantName = async (p: Product) => {
  const r = await getRestaurantById(p.restaurantId);
  return { ...p, restaurant: r?.name ?? "" };
};

// ---------- Legacy named exports (kept for older imports) ----------
export const restaurants = restaurantsDB;
export const foods = productsDB;
