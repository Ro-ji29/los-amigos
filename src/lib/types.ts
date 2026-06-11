export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  veg?: boolean;
  kind: "food" | "drink";
};

export type CartItem = MenuItem & { qty: number };

export type Order = {
  id: string;
  table: string;
  items: CartItem[];
  total: number;
  createdAt: number;
  status: "pending" | "confirmed" | "delivered";
};

export type EventItem = {
  id: string;
  title: string;
  schedule: string;
  description: string;
};
