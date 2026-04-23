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

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: Exclude<Category, "All">;
  restaurant: string;
  description: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  cuisine: string;
  priceRange: "$" | "$$" | "$$$";
}

export const restaurants: Restaurant[] = [
  { id: "r1", name: "The Hungry Bistro", image: r1, rating: 4.8, deliveryTime: "20–30 min", cuisine: "American · Burgers", priceRange: "$$" },
  { id: "r2", name: "Forno Napoletano", image: r2, rating: 4.9, deliveryTime: "25–35 min", cuisine: "Italian · Pizza", priceRange: "$$" },
  { id: "r3", name: "Sakura Sushi Bar", image: r3, rating: 4.7, deliveryTime: "30–40 min", cuisine: "Japanese · Sushi", priceRange: "$$$" },
  { id: "r4", name: "El Camino Tacos", image: r4, rating: 4.6, deliveryTime: "15–25 min", cuisine: "Mexican · Street Food", priceRange: "$" },
];

export const foods: FoodItem[] = [
  { id: "f1", name: "Classic Cheeseburger", price: 8.99, image: burger, category: "Burgers", restaurant: "The Hungry Bistro", description: "Juicy beef patty, melted cheddar, fresh lettuce." },
  { id: "f2", name: "Pepperoni Pizza", price: 12.5, image: pizza, category: "Pizza", restaurant: "Forno Napoletano", description: "Wood-fired crust, mozzarella, basil & pepperoni." },
  { id: "f3", name: "Salmon Avocado Roll", price: 14.0, image: sushi, category: "Sushi", restaurant: "Sakura Sushi Bar", description: "Fresh salmon, ripe avocado, sushi rice." },
  { id: "f4", name: "Carne Asada Tacos", price: 9.75, image: tacos, category: "Tacos", restaurant: "El Camino Tacos", description: "Grilled steak, cilantro, lime, soft tortilla." },
  { id: "f5", name: "Golden Fries", price: 4.5, image: fries, category: "Burgers", restaurant: "The Hungry Bistro", description: "Crispy hand-cut fries with sea salt." },
  { id: "f6", name: "Citrus Orange Fizz", price: 3.25, image: drink, category: "Drinks", restaurant: "The Hungry Bistro", description: "Sparkling orange refresher over ice." },
  { id: "f7", name: "Molten Lava Cake", price: 6.99, image: dessert, category: "Desserts", restaurant: "Forno Napoletano", description: "Warm chocolate cake with vanilla ice cream." },
  { id: "f8", name: "Margherita Classica", price: 11.0, image: pizza, category: "Pizza", restaurant: "Forno Napoletano", description: "San Marzano tomato, fior di latte, basil." },
];

export const categories: Category[] = ["All", "Burgers", "Pizza", "Sushi", "Tacos", "Drinks", "Desserts"];
