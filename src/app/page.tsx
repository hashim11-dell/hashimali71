"use client";

import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export default function ProductPage() {
  const product: Product = {
    id: 1,
    name: "Stylish Sneakers",
    price: 4999,
    description: "High-quality sneakers for casual and sports wear.",
    image: "/sneakr.jpeg", // public folder me rakhein
  };

  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    alert(`${quantity} x ${product.name} added to cart!`);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 flex flex-col md:flex-row gap-8">
      {/* Product Image */}
      <div className="flex-1">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-xl font-semibold text-green-600">₹{product.price}</p>
        <p className="text-gray-700">{product.description}</p>

        <div className="flex items-center gap-4 mt-4">
          <label htmlFor="quantity" className="font-medium">Quantity:</label>
          <input
            id="quantity"
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-20 p-2 border rounded"
          />
        </div>

        <button
          onClick={handleAddToCart}
          className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
