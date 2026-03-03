'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, CheckCircle, CreditCard, Loader2, MapPin, Package, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';

export default function CheckoutPage() {
    const { cartItems, cartTotal, clearCart } = useCart();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);

    // Mock calculations
    const shippingCost = 15.00;
    const taxRate = 0.08;
    const taxAmount = cartTotal * taxRate;
    const finalTotal = cartTotal + shippingCost + taxAmount;

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setOrderComplete(true);
        clearCart();

        // Optional: Redirect after delay
        // setTimeout(() => router.push('/'), 5000);
    };

    if (orderComplete) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center animate-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Order Successful!</h2>
                    <p className="text-slate-500 mb-8">
                        Thank you for your purchase. Your order has been confirmed and will be shipped shortly.
                    </p>
                    <Link
                        href="/"
                        className="block w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold transition-colors"
                    >
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <ShoppingBag size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
                    <p className="text-slate-500 my-2">Add some parts to your cart to proceed to checkout.</p>
                    <Link href="/" className="mt-4 inline-flex items-center text-blue-600 hover:underline font-medium">
                        <ArrowLeft size={16} className="mr-2" />
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center mb-8">
                    <Link href="/" className="flex items-center text-slate-500 hover:text-slate-800 transition-colors">
                        <ArrowLeft size={20} className="mr-2" />
                        <span className="font-medium">Back</span>
                    </Link>
                    <h1 className="text-2xl font-bold text-slate-900 ml-4">Checkout</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Forms */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* Shipping Address */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                    <MapPin size={18} />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900">Shipping Address</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                    <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Doe" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                                    <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="1234 Main St" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                                    <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="New York" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Postal Code</label>
                                    <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="10001" />
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                    <CreditCard size={18} />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900">Payment Method</h2>
                            </div>

                            <div className="space-y-4">
                                <div className="border border-blue-500 bg-blue-50 rounded-xl p-4 flex items-center gap-4 cursor-pointer">
                                    <div className="w-5 h-5 rounded-full border-[5px] border-blue-600 bg-white"></div>
                                    <div className="flex-1">
                                        <div className="font-bold text-slate-900 text-sm">Credit Card</div>
                                        <div className="text-slate-500 text-xs">Visa, Mastercard, Amex</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="w-8 h-5 bg-white rounded border border-slate-200"></div>
                                        <div className="w-8 h-5 bg-white rounded border border-slate-200"></div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                                        <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" placeholder="0000 0000 0000 0000" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Expiry</label>
                                        <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" placeholder="MM/YY" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">CVC</label>
                                        <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" placeholder="123" />
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                Order Summary
                                <span className="text-slate-400 font-normal text-sm">({cartItems.length} items)</span>
                            </h2>

                            {/* Items */}
                            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 mb-6">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="w-16 h-16 bg-slate-50 rounded-lg border border-slate-100 flex-shrink-0 flex items-center justify-center relative overflow-hidden">
                                            {item.image ? (
                                                <Image src={item.image} alt={item.name} fill className="object-contain mix-blend-multiply p-1" />
                                            ) : (
                                                <Package size={20} className="text-slate-300" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <h4 className="text-sm font-medium text-slate-900 line-clamp-2">{item.name}</h4>
                                                <span className="text-sm font-bold text-slate-900 ml-2">${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="space-y-3 pt-6 border-t border-slate-100">
                                <div className="flex justify-between text-slate-500 text-sm">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-slate-500 text-sm">
                                    <span>Shipping</span>
                                    <span>${shippingCost.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-slate-500 text-sm">
                                    <span>Estimated Tax (8%)</span>
                                    <span>${taxAmount.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-slate-900 font-bold text-xl pt-4 border-t border-slate-100">
                                    <span>Total</span>
                                    <span>${finalTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Place Order Button */}
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isProcessing}
                                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 transform active:scale-[0.99]"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck size={20} />
                                        Place Order
                                    </>
                                )}
                            </button>

                            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                                <Truck size={14} />
                                Free 2-Day Shipping included
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
