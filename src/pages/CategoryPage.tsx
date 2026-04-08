import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { categoryDescriptions, categoryFromSlug, products } from "../data";
import type { CartItem, Product } from "../types";

type Props = {
  byId: Record<string, Product>;
  cart: CartItem[];
  wishlist: Set<string>;
  onAddToCart: (productId: string) => void;
  onUseSubstitute: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onNotifyMe: (productId: string) => void;
};

export default function CategoryPage({
  byId,
  wishlist,
  onAddToCart,
  onUseSubstitute,
  onToggleWishlist,
  onNotifyMe,
}: Props) {
  const { slug } = useParams<{ slug: string }>();
  const categoryName = slug ? categoryFromSlug(slug) : null;

  const categoryProducts = useMemo(
    () => (categoryName ? products.filter((p) => p.category === categoryName) : []),
    [categoryName],
  );

  if (!categoryName) {
    return (
      <div className="category-page">
        <div className="cp-inner">
          <h1>Category not found</h1>
          <Link to="/" className="back-link">&larr; Back to Home</Link>
        </div>
      </div>
    );
  }

  const description = categoryDescriptions[categoryName] ?? "";

  return (
    <div className="category-page">
      <div className="cp-inner">
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="bc-sep">/</span>
          <span>{categoryName}</span>
        </nav>

        <div className="cp-header">
          <div>
            <h1>{categoryName}</h1>
            {description && <p className="cp-desc">{description}</p>}
          </div>
          <span className="cp-count">{categoryProducts.length} items</span>
        </div>

        {categoryProducts.length === 0 ? (
          <p className="cp-empty">No products found in this category.</p>
        ) : (
          <div className="product-grid">
            {categoryProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                substitute={p.substituteId ? byId[p.substituteId] : undefined}
                isWishlisted={wishlist.has(p.id)}
                onAddToCart={onAddToCart}
                onUseSubstitute={onUseSubstitute}
                onToggleWishlist={onToggleWishlist}
                onNotifyMe={onNotifyMe}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
