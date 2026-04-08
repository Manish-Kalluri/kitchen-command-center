import { useMemo } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { categorySlug } from "../data";
import type { CartItem, Product } from "../types";

const money = (v: number) => `$${v.toFixed(2)}`;

type Props = {
  inventory: Product[];
  byId: Record<string, Product>;
  cart: CartItem[];
  wishlist: Set<string>;
  onAddToCart: (productId: string, analytics?: "quick_reorder_add") => void;
  onUseSubstitute: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onNotifyMe: (productId: string) => void;
  onOpenReqPanel: () => void;
  onSetCategory: (cat: string) => void;
};

export default function HomePage({
  inventory,
  byId,
  wishlist,
  onAddToCart,
  onUseSubstitute,
  onToggleWishlist,
  onNotifyMe,
  onOpenReqPanel,
  onSetCategory,
}: Props) {
  const quickReorder = useMemo(
    () =>
      [...inventory]
        .sort((a, b) => b.orderFrequency - a.orderFrequency)
        .slice(0, 10),
    [inventory],
  );

  const featured = useMemo(
    () =>
      inventory
        .filter((p) => p.category === "WHAT'S NEW" || p.orderFrequency > 45)
        .slice(0, 8),
    [inventory],
  );

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Bright Flavors for Spring Plates</h1>
          <p>Seasonal Ingredients, Spring Inspired</p>
          <Link
            to={`/category/${categorySlug("PRODUCE")}`}
            className="hero-cta"
            onClick={() => onSetCategory("PRODUCE")}
          >
            Browse Produce
          </Link>
        </div>
      </section>

      <section className="features-row">
        <div className="feature-card fc-exclusives">
          <span className="fc-label">
            SILVERT<br />EXCLUSIVES
          </span>
          <span className="fc-sub">Shop Items Only Available Here!</span>
        </div>
        <button type="button" className="feature-card fc-guide" onClick={onOpenReqPanel}>
          <span className="fc-label">
            MY<br />ORDER<br />GUIDE
          </span>
        </button>
        <Link to={`/category/${categorySlug("WHAT'S NEW")}`} className="feature-card fc-specials">
          <span className="fc-label">
            FAMILY MEAL<br />SPECIALS
          </span>
        </Link>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Quick Reorder</h2>
          <span className="section-sub">Your top items &mdash; 1-click add</span>
        </div>
        <div className="reorder-carousel">
          {quickReorder.map((p) => (
            <button
              key={p.id}
              type="button"
              className="reorder-chip"
              onClick={() => onAddToCart(p.id, "quick_reorder_add")}
              disabled={p.inventoryStatus === "out_of_stock"}
            >
              <img src={p.image} alt={p.name} />
              <span className="rc-name">{p.name}</span>
              <span className="rc-price">{money(p.price)}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Spring Menu Inspo</h2>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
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
      </section>
    </>
  );
}
