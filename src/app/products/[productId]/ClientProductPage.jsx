'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import Image from 'next/image';
import AddToCart from '../../components/actions/addToCart';
import BuyNow from "../../components/actions/buyNow"
export default function ClientProductPage({ productId }) {
    const allProducts = useSelector((state) => state.products.items);
    const product = allProducts.find((p) => p.id === productId);

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div className="flex flex-col sm:flex-row items-center justify-center p-10">
            <div className="w-full sm:w-6/12 lg:w-6/12 flex justify-center">
                <Image
                    src={product.images[0]?.src || '/fallback-image.jpg'}
                    alt={product.name}
                    width={500}
                    height={500}
                    className="w-[70%]"
                />
            </div>
            <div className="w-full g-2 sm:w-6/12 lg:w-6/12 mt-6 sm:mt-0">
                <h1 className="text-2xl">{product.name}</h1>
                <div className="text-sm text-gray-500 mb-4">
                    <p>Category: {product.category || 'Unknown'}</p>
                    <p>Brand: {product.brands?.[0]?.name || 'Unknown'}</p>
                    <p>Rating: {product.average_rating || 'N/A'} stars</p>
                    <p>Stock Status: {product.stock_status}</p>
                </div>
                <p>ID: {product.id}</p>
                <div>
                    <h4>Description:</h4>
                    <div
                        className="text-sm text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: product.description }}
                    />
                </div>
                <div className="product-grid-details mt-4">
                    <div className="product-grid-price flex items-center gap-1">
                        <span className="text-xl font-semibold">Price : ₹{product.price}</span>
                        <span className="line-through text-gray-400">₹{product.regular_price}</span>
                    </div>
                </div>
                <div className='flex gap-3'>
                    <AddToCart productId={product.id} />
                    <BuyNow />
                </div>
            </div>
        </div>
    );
}
