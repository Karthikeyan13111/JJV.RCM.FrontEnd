"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getProductById } from "@/services/productService";

export default function ProductDetails() {

  const params = useParams();
  const id = params?.id as string;

  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    if (id) {
      getProductById(id).then(setProduct);
    }
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-10 grid grid-cols-2 gap-10">

      <div className="border p-10 flex items-center justify-center h-[400px]">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full object-contain"
        />
      </div>

      <div>

        <h1 className="text-3xl font-bold">
          {product.name}
        </h1>

        <p className="text-gray-500 mt-2">
          {product.brandName} | {product.categoryName}
        </p>

        <p className="text-green-600 text-2xl mt-4">
          ₹{product.price}
        </p>

        <p className="mt-2">
          ⭐ {product.averageRating}
        </p>

        <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded">
          Add to Cart
        </button>

      </div>
    </div>
  );
}