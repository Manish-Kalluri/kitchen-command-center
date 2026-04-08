import { useState } from "react";
import type { InventoryStatus, Product } from "../types";

const statusLabel: Record<InventoryStatus, string> = {
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "86'D",
};

const money = (v: number) => `$${v.toFixed(2)}`;

type Props = {
  product: Product;
  substitute?: Product;
  isWishlisted: boolean;
  onAddToCart: (productId: string) => void;
  onUseSubstitute: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onNotifyMe: (productId: string) => void;
};

export default function ProductCard({
  product: p,
  substitute: sub,
  isWishlisted,
  onAddToCart,
  onUseSubstitute,
  onToggleWishlist,
  onNotifyMe,
}: Props) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(p.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <div className="pc-img-wrap">
        <img src={p.image} alt={p.name} />
        <span className={`inv-badge ${p.inventoryStatus}`}>
          {statusLabel[p.inventoryStatus]}
        </span>
        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={() => onToggleWishlist(p.id)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={isWishlisted ? "var(--bad)" : "none"}
              stroke={isWishlisted ? "var(--bad)" : "rgba(255,255,255,0.8)"}
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>
      <div className="pc-body">
        <p className="pc-brand">{p.brand}</p>
        <h3>{p.name}</h3>
        <p className="pc-meta">{p.sku} &middot; {p.unit}</p>
        <p className="pc-price">{money(p.price)}</p>

        {p.inventoryStatus === "out_of_stock" ? (
          <>
            <button type="button" className="btn-add" disabled>
              86'D &mdash; Unavailable
            </button>
            <button
              type="button"
              className="btn-notify"
              onClick={() => onNotifyMe(p.id)}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" className="notify-icon">
                <path d="M4 4h16v12H5.17L4 17.17V4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              Notify Me When Available
            </button>
          </>
        ) : (
          <button
            type="button"
            className={`btn-add ${justAdded ? "added" : ""}`}
            onClick={handleAdd}
          >
            {justAdded ? "Added!" : "Add to Cart"}
          </button>
        )}

        {(p.inventoryStatus === "low_stock" || p.inventoryStatus === "out_of_stock") &&
          sub && (
            <button
              type="button"
              className="btn-sub"
              onClick={() => onUseSubstitute(p.id)}
            >
              Use Substitute: {sub.name}
            </button>
          )}
      </div>
    </article>
  );
}
