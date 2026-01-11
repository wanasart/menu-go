"use client";

import { ShoppingCart, Utensils } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavbarUI } from "@/components/UiProvider";

export function Navbar() {
  const { restaurantName, tableNo, orderCount } = useNavbarUI();

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between border-b bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <Utensils className="h-6 w-6 text-primary" />
        <div>
          <div className="font-semibold">{restaurantName}</div>
          <div className="text-xs text-muted-foreground">
            โต๊ะ {tableNo}
          </div>
        </div>
      </div>

      <Link href="/order">
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {orderCount > 0 && (
            <Badge className="absolute -right-2 -top-2 px-1">
              {orderCount}
            </Badge>
          )}
        </Button>
      </Link>
    </div>
  );
}