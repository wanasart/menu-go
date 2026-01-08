"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Category } from "./CategoryTabs";

type CategoryDrawerProps = {
  open: boolean;
  categories: Category[];
  activeKey: string;
  onChange: (key: string) => void;
  onOpenChange: (open: boolean) => void;
};

export function CategoryDrawer({
  open,
  categories,
  activeKey,
  onChange,
  onOpenChange,
}: CategoryDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[85vh]">
        {/* Header (fixed) */}
        <DrawerHeader className="border-b">
          <DrawerTitle>หมวดหมู่ทั้งหมด</DrawerTitle>
        </DrawerHeader>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto divide-y">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.key === activeKey;

            return (
              <button
                key={cat.key}
                onClick={() => {
                  onChange(cat.key);
                  onOpenChange(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-4 text-left transition",
                  "hover:bg-muted/50",
                  isActive && "bg-muted"
                )}
              >
                <Icon className="h-5 w-5 shrink-0 text-primary" />
                <span className="flex-1 font-medium">
                  {cat.label}
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            );
          })}
        </div>
      </DrawerContent>
    </Drawer>
  );
}