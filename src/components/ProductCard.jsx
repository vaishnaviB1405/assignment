import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="bg-surface p-6 hover:-translate-y-1 transition-all duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full aspect-[4/5] object-cover mb-4"
      />
      <h3 className="font-heading text-xl mb-2">{product.name}</h3>
      <p className="text-textMuted text-sm mb-4">
        {product.shortDescription}
      </p>
      <p className="mb-4">Rs.{product.price}</p>
      <Link to={`/products/${product.id}`} className="text-accent text-sm">
        View Details
      </Link>
    </div>
  );
}