"use client";

import { useNavbarUI } from "@/components/UiProvider";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/NavBar";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function SummaryPage() {
    const { orderItems, tableNo } = useNavbarUI();

    const subtotal = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const vat = subtotal * 0.07;
    const serviceCharge = subtotal * 0.1;
    const total = subtotal + vat + serviceCharge;

    return (
        <div className="flex h-screen flex-col bg-gray-50">
            <Navbar />

            <main className="flex-1 overflow-y-auto p-4">
                <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-md">
                    <div className="mb-6 text-center">
                        <CheckCircle2 className="mx-auto mb-2 h-12 w-12 text-green-500" />
                        <h1 className="text-2xl font-bold">สรุปยอดชำระเงิน</h1>
                        <p className="text-muted-foreground">โต๊ะ {tableNo}</p>
                    </div>

                    <div className="mb-6 space-y-2 border-b pb-4">
                        {orderItems.map((item) => (
                            <div key={item.name} className="flex justify-between text-sm">
                                <span>
                                    {item.name} x {item.quantity}
                                </span>
                                <span>฿{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-muted-foreground">
                            <span>ยอดรวมค่าอาหาร</span>
                            <span>฿{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>VAT (7%)</span>
                            <span>฿{vat.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>Service Charge (10%)</span>
                            <span>฿{serviceCharge.toFixed(2)}</span>
                        </div>
                        <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
                            <span>ยอดสุทธิ</span>
                            <span className="text-primary">฿{total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="mt-8 space-y-3">
                        <Button className="w-full" size="lg">
                            ชำระเงิน (QR Code)
                        </Button>
                        <Button variant="outline" className="w-full" size="lg">
                            เรียกพนักงานเก็บเงิน
                        </Button>
                        <Link href="/" className="block">
                            <Button variant="ghost" className="w-full">
                                กลับหน้าหลัก
                            </Button>
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
