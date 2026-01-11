"use client";

import { createContext, useContext, useState } from "react";

type OrderItem = {
  name: string;
  price: number;
  imageSrc: string;
  quantity: number;
};

type NavbarUIContextType = {
  restaurantName: string;
  tableNo: string;
  orderCount: number;
  orderItems: OrderItem[];
  addItem: (item: OrderItem) => void;
  updateItem: (name: string, quantity: number) => void;
};

const NavbarUIContext = createContext<NavbarUIContextType | null>(null);

export function NavbarUIProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const addItem = (item: OrderItem) => {
    setOrderItems((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        const newQuantity = existing.quantity + item.quantity;
        if (newQuantity <= 0) {
          return prev.filter((i) => i.name !== item.name);
        }
        return prev.map((i) =>
          i.name === item.name ? { ...i, quantity: newQuantity } : i
        );
      }
      if (item.quantity <= 0) return prev;
      return [...prev, item];
    });
  };

  const updateItem = (name: string, quantity: number) => {
    setOrderItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((i) => i.name !== name);
      }
      return prev.map((i) => (i.name === name ? { ...i, quantity } : i));
    });
  };

  return (
    <NavbarUIContext.Provider
      value={{
        restaurantName: "Menu-Go Bistro",
        tableNo: "A12",
        orderCount: orderItems.reduce((sum, i) => sum + i.quantity, 0),
        orderItems,
        addItem,
        updateItem,
      }}
    >
      {children}
    </NavbarUIContext.Provider>
  );
}

export function useNavbarUI() {
  const ctx = useContext(NavbarUIContext);
  if (!ctx) {
    throw new Error("useNavbarUI must be used inside NavbarUIProvider");
  }
  return ctx;
}