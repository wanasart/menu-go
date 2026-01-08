"use client";

import { cn } from "@/lib/utils";
import { LucideIcon, Menu } from "lucide-react";

export type Category = {
  key: string;
  label: string;
  icon: LucideIcon;
};

type CategoryTabsProps = {
  categories: Category[];
  activeKey: string;
  onChange: (key: string) => void;
  onOpenDrawer: () => void;
};

export function CategoryTabs({
  categories,
  activeKey,
  onChange,
  onOpenDrawer,
}: CategoryTabsProps) {
  return (
    <div className="sticky top-[64px] z-40 border-b bg-white">
      <div className="flex items-center gap-2 px-2 py-2">
        {/* Drawer Icon Button */}
        <button
          onClick={onOpenDrawer}
          aria-label="เปิดหมวดหมู่ทั้งหมด"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-white hover:bg-muted"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Horizontal Scroll Tabs */}
        <div className="flex flex-1 gap-4 overflow-x-auto px-2 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.key === activeKey;

            return (
              <button
                key={cat.key}
                onClick={() => onChange(cat.key)}
                className={cn(
                  "flex flex-col items-center gap-1 px-2 pb-1 text-sm transition whitespace-nowrap",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{cat.label}</span>

                {isActive && (
                  <span className="mt-1 h-0.5 w-full rounded bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}