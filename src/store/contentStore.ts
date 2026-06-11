import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { EventItem, MenuItem, Order } from "@/lib/types";
import { defaultMenu } from "@/data/menu";
import { defaultEvents } from "@/data/events";

type ContentState = {
  menu: MenuItem[];
  events: EventItem[];
  orders: Order[];
  hours: string;
  tables: string[];
  setMenu: (m: MenuItem[]) => void;
  addMenuItem: (m: MenuItem) => void;
  updateMenuItem: (id: string, m: Partial<MenuItem>) => void;
  removeMenuItem: (id: string) => void;
  addEvent: (e: EventItem) => void;
  updateEvent: (id: string, e: Partial<EventItem>) => void;
  removeEvent: (id: string) => void;
  setHours: (h: string) => void;
  addOrder: (o: Order) => void;
  setOrderStatus: (id: string, status: Order["status"]) => void;
  clearOrders: () => void;
  addTable: (t: string) => void;
  removeTable: (t: string) => void;
};

export const useContent = create<ContentState>()(
  persist(
    (set) => ({
      menu: defaultMenu,
      events: defaultEvents,
      orders: [],
      hours: "Lun-Sam: 11h00 – 23h00 · Dim: 12h00 – 22h00",
      tables: ["1", "2", "3", "4", "5"],
      setMenu: (menu) => set({ menu }),
      addMenuItem: (m) => set((s) => ({ menu: [...s.menu, m] })),
      updateMenuItem: (id, m) =>
        set((s) => ({ menu: s.menu.map((i) => (i.id === id ? { ...i, ...m } : i)) })),
      removeMenuItem: (id) => set((s) => ({ menu: s.menu.filter((i) => i.id !== id) })),
      addEvent: (e) => set((s) => ({ events: [...s.events, e] })),
      updateEvent: (id, e) =>
        set((s) => ({ events: s.events.map((i) => (i.id === id ? { ...i, ...e } : i)) })),
      removeEvent: (id) => set((s) => ({ events: s.events.filter((i) => i.id !== id) })),
      setHours: (hours) => set({ hours }),
      addOrder: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      setOrderStatus: (id, status) =>
        set((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) })),
      clearOrders: () => set({ orders: [] }),
      addTable: (t) =>
        set((s) => ({ tables: s.tables.includes(t) ? s.tables : [...s.tables, t] })),
      removeTable: (t) => set((s) => ({ tables: s.tables.filter((x) => x !== t) })),
    }),
    { name: "los-amigos-content" }
  )
);
