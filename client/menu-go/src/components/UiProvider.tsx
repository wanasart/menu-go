"use client";

import { createContext, useContext } from "react";

type NavbarUIContextType = {
  restaurantName: string;
  tableNo: string;
  orderCount: number;
};

const NavbarUIContext = createContext<NavbarUIContextType | null>(null);

export function NavbarUIProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NavbarUIContext.Provider
      value={{
        restaurantName: "Menu-Go Bistro",
        tableNo: "A12",
        orderCount: 3,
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