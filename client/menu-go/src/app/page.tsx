"use client";

import { useState } from "react";
import { Navbar } from "@/components/NavBar";
import { CategoryTabs, Category } from "@/components/CategoryTabs";
import { CategoryDrawer } from "@/components/CategoryDrawer";
import {
  Utensils,
  Star,
  Soup,
  Coffee,
  IceCream,
  Flame,
  Salad,
  Pizza,
  Beef,
  Sandwich,
  Fish,
  Vegan,
} from "lucide-react";

export const categories: Category[] = [
  { key: "all", label: "ทั้งหมด", icon: Utensils },
  { key: "recommended", label: "แนะนำ", icon: Star },

  { key: "main", label: "จานเดียว", icon: Soup },
  { key: "grill", label: "ย่าง / ปิ้ง", icon: Flame },
  { key: "steak", label: "สเต๊ก", icon: Beef },
  { key: "pizza", label: "พิซซ่า", icon: Pizza },

  { key: "snack", label: "ของทานเล่น", icon: Sandwich },
  { key: "salad", label: "สลัด", icon: Salad },
  { key: "seafood", label: "ซีฟู้ด", icon: Fish },
  { key: "vegan", label: "มังสวิรัติ", icon: Vegan },

  { key: "drink", label: "เครื่องดื่ม", icon: Coffee },
  { key: "dessert", label: "ของหวาน", icon: IceCream },
];

export default function Page() {
  const [activeKey, setActiveKey] = useState("all");
  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <div className="flex h-screen flex-col">
      <Navbar />

      <CategoryTabs
        categories={categories}
        activeKey={activeKey}
        onChange={setActiveKey}
        onOpenDrawer={() => setOpenDrawer(true)}
      />

      <main className="flex-1 overflow-y-auto p-4">
        <h2 className="mb-4 font-semibold">
          หมวดหมู่:{" "}
          {categories.find((c) => c.key === activeKey)?.label}
        </h2>

        {/* menu list */}
      </main>

      <CategoryDrawer
        open={openDrawer}
        categories={categories}
        activeKey={activeKey}
        onChange={setActiveKey}
        onOpenChange={setOpenDrawer}
      />
    </div>
  );
}