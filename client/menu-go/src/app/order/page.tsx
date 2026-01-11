"use client";

import { useNavbarUI } from "@/components/UiProvider";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/NavBar";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function OrderPage() {
    const { orderItems, updateItem } = useNavbarUI();
    const router = useRouter();

    const totalAmount = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handleOrder = () => {
        // In a real app, this would send the order to the backend
        alert("ส่งรายการอาหารเรียบร้อยแล้ว!");
    };

    return (
        <div className="flex h-screen flex-col bg-gray-50">
            <Navbar />

            <main className="flex-1 overflow-y-auto p-4">
                <h1 className="mb-6 text-2xl font-bold">รายการอาหารที่เลือก</h1>

                {orderItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center space-y-4 py-12 text-muted-foreground">
                        <p>ยังไม่มีรายการอาหาร</p>
                        <Link href="/">
                            <Button variant="outline">กลับไปเลือกอาหาร</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orderItems.map((item) => (
                            <div
                                key={item.name}
                                className="flex items-center gap-4 rounded-lg border bg-white p-4 shadow-sm"
                            >
                                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                                    <Image
                                        src={item.imageSrc}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="flex-1">
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        ฿{item.price.toFixed(2)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => {
                                            if (item.quantity === 1) {
                                                // Remove item if quantity becomes 0
                                                updateItem(item.name, 0);
                                            } else {
                                                updateItem(item.name, item.quantity - 1);
                                            }
                                        }}
                                    >
                                        {item.quantity === 1 ? (
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        ) : (
                                            <Minus className="h-4 w-4" />
                                        )}
                                    </Button>
                                    <span className="w-6 text-center font-medium">
                                        {item.quantity}
                                    </span>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => updateItem(item.name, item.quantity + 1)}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {orderItems.length > 0 && (
                <div className="border-t bg-white p-4 shadow-up">
                    <div className="mb-4 flex items-center justify-between text-lg font-semibold">
                        <span>รวมทั้งหมด</span>
                        <span>฿{totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Button
                            variant="default"
                            size="lg"
                            className="w-full bg-green-600 hover:bg-green-700"
                            onClick={handleOrder}
                        >
                            สั่งอาหาร
                        </Button>
                        <Link href="/summary" className="w-full">
                            <Button variant="secondary" size="lg" className="w-full">
                                เช็คบิล
                            </Button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
