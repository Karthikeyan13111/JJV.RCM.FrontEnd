import Link from "next/link";

export default function ProductCard({ product }: any) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="border rounded-lg p-4 shadow hover:shadow-lg cursor-pointer">

        <div className="h-[200px] flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="h-full object-contain"
          />
        </div>

        <h2 className="text-lg font-semibold mt-2">
          {product.name}
        </h2>

        <p className="text-gray-500">
          {product.brandName}
        </p>

        <p className="text-green-600 font-bold mt-2">
          ₹{product.price}
        </p>

      </div>
    </Link>
  );
}