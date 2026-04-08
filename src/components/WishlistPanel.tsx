import type { Product } from "../types";

const money = (v: number) => `$${v.toFixed(2)}`;

type Props = {
  items: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (productId: string) => void;
};

export default function WishlistPanel({ items, onClose, onRemove, onAddToCart }: Props) {
  return (
    <aside className="wishlist-panel">
      <div className="wish-panel-header">
        <h2>My Wish List ({items.length})</h2>
        <button type="button" className="close-btn" onClick={onClose}>
          &times;
        </button>
      </div>

      {items.length === 0 && (
        <p className="wish-empty">
          Your wish list is empty. Tap the heart icon on any product to save it here.
        </p>
      )}

      {items.map((p) => (
        <div key={p.id} className="wish-row">
          <img src={p.image} alt={p.name} className="wish-thumb" />
          <div className="wish-info">
            <span className="wish-name">{p.name}</span>
            <span className="wish-price">{money(p.price)} / {p.unit}</span>
          </div>
          <div className="wish-actions">
            {p.inventoryStatus !== "out_of_stock" ? (
              <button
                type="button"
                className="btn-add-sm"
                onClick={() => onAddToCart(p.id)}
              >
                Add
              </button>
            ) : (
              <span className="wish-oos">86'D</span>
            )}
            <button
              type="button"
              className="wish-remove"
              onClick={() => onRemove(p.id)}
              aria-label="Remove from wishlist"
            >
              &times;
            </button>
          </div>
        </div>
      ))}
    </aside>
  );
}
