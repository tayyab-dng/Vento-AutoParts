'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { ShoppingCart } from 'lucide-react';
import { Article } from '@/types';

interface AddToCartButtonProps {
    article: Article;
    price: string;
}

export default function AddToCartButton({ article, price }: AddToCartButtonProps) {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart({
            id: article.articleId,
            articleNo: article.articleNo,
            name: article.articleProductName,
            price: parseFloat(price),
            image: article.s3image || null,
            quantity: 1,
            supplierName: article.supplierName,
        });
    };

    return (
        <button
            onClick={handleAddToCart}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 transform active:scale-95"
        >
            <ShoppingCart size={20} />
            Add to Cart
        </button>
    );
}
