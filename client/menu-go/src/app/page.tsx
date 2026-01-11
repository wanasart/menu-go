"use client";

import { useState, useEffect } from "react";
import { useNavbarUI } from "@/components/UiProvider";
import { Navbar } from "@/components/NavBar";
import { MenuCard } from "@/components/MenuCard";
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

// API Types
type ApiMenu = {
  id: string;
  name: string;
  url: string;
  price: number;
  recommanded?: boolean;
  category: {
    id: string;
    name: string;
  };
};

const API_BASE_URL = "https://wanasart-backend-service-production.up.railway.app";




export default function Page() {
  const [activeKey, setActiveKey] = useState("all");
  const [openDrawer, setOpenDrawer] = useState(false);
  const { addItem, updateItem } = useNavbarUI();

  const [menuItems, setMenuItems] = useState<ApiMenu[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/menu-go/menus`);
        const data = await res.json();
        setMenuItems(data.data);
      } catch (error) {
        console.error("Failed to fetch menus:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (item: ApiMenu, qty: number) => {
    if (qty > 0) {
      addItem({
        name: item.name,
        price: item.price,
        imageSrc: item.url.startsWith("http") ? item.url : `${API_BASE_URL}${item.url}`,
        quantity: qty,
      });
    }
    updateItem(item.name, qty);
  };

  const getCategoryKey = (categoryName: string) => {
    const found = categories.find((c) => c.label === categoryName);
    return found ? found.key : "other";
  };

  const filteredItems = menuItems.filter((item) => {
    if (activeKey === "all") return true;
    if (activeKey === "recommended") return item.recommanded;
    return getCategoryKey(item.category.name) === activeKey;
  });

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              imageSrc={item.url.startsWith("http") ? item.url : `${API_BASE_URL}${item.url}`}
              name={item.name}
              price={item.price}
              onChange={(qty) => handleChange(item, qty)}
            />
          ))}
        </div>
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