"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AddToCart from '@/src/app/components/actions/addToCart'
import AddToWishList from "@/src/app/components/actions/addToWishlist";

export default function Product_Item({ product }) {
    return (
        <div className="flex flex-col justify-between p-4 border rounded-lg shadow-sm bg-accent h-full">

            {/* Image with Absolute Labels */}
            <div className="relative">
                {/* Discount Badge */}
                {product.regular_price && product.price && (
                    <div className="absolute top-2 left-2 bg-primary text-accent px-2 py-1 rounded-md text-sm font-medium shadow">
                        {`${Math.round(
                            ((product.regular_price - product.price) / product.regular_price) * 100
                        )}% Off`}
                    </div>
                )}

                {/* Wishlist Icon */}
                <div className="absolute top-2 right-2 text-primary text-2xl cursor-pointer bg-accent rounded-full p-1 shadow">
                    <AddToWishList product={product} />
                </div>

                {/* Product Image */}
                <Image
                    className="w-full h-auto aspect-square object-cover rounded-md"
                    src={
                        product.images[0]?.src ||
                        "https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder-images-image_large.png?v=1530129081"
                    }
                    alt={product.name}
                    width={800}
                    height={450}
                />
            </div>

            {/* Product Details */}
            <div className="text-center mt-3 flex-1 flex flex-col justify-between">
                <h3 className="text-base font-normal line-clamp-2 leading-snug min-h-[48px]">
                    {product.name}
                </h3>

                <div className="flex justify-center items-center gap-4 mt-2">
                    <span className="text-xl font-bold text-red-600 leading-none">
                        ₹{product.price}
                    </span>

                    {product.regular_price && (
                        <span className="text-gray-500 text-lg line-through leading-none">
                            ₹{product.regular_price}
                        </span>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-around mt-4">
                <AddToCart product={product} />
                <Link
                    href={`/products/${product.id}`}
                    className="bg-primary text-accent px-4 py-2 rounded hover:bg-secondary transition"
                >
                    View Details
                </Link>
            </div>
        </div>

    );
}
