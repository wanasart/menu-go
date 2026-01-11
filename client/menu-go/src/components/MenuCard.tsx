"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

interface MenuCardProps {
  imageSrc: string;
  name: string;
  price: number;
  onChange?: (quantity: number) => void;
}

export function MenuCard({
  imageSrc,
  name,
  price,
  onChange,
}: MenuCardProps) {
  const [quantity, setQuantity] = useState(0);

  const increase = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    onChange?.(newQty);
  };

  const decrease = () => {
    if (quantity === 0) return;
    const newQty = quantity - 1;
    setQuantity(newQty);
    onChange?.(newQty);
  };

  return (
    <div className="group rounded-xl border bg-card shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-40 w-full overflow-hidden rounded-t-xl">
        <Image
          src={imageSrc}
          alt={name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="text-center">
          <h3 className="text-base font-semibold line-clamp-1">{name}</h3>
          <p className="text-sm text-muted-foreground">
            ฿{price.toFixed(2)}
          </p>
        </div>

        {/* Quantity Control */}
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={decrease}
            disabled={quantity === 0}
          >
            <Minus className="h-4 w-4" />
          </Button>

          <span className="min-w-8 text-center text-base font-medium">
            {quantity}
          </span>

          <Button variant="outline" size="icon" onClick={increase}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Add to cart hint */}
        {quantity > 0 && (
          <p className="text-center text-xs text-primary">
            เพิ่มแล้ว {quantity} รายการ
          </p>
        )}
      </div>
    </div>
  );
}
