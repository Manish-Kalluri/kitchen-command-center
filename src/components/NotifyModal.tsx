import { useState } from "react";
import type { Product } from "../types";

type Props = {
  product: Product;
  onClose: () => void;
};

export default function NotifyModal({ product, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    console.info("notify_me_subscription", { productId: product.id, email });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn modal-close" onClick={onClose}>
          &times;
        </button>

        {submitted ? (
          <div className="notify-success">
            <svg viewBox="0 0 24 24" width="48" height="48" className="notify-check">
              <circle cx="12" cy="12" r="10" fill="none" stroke="var(--good)" strokeWidth="2" />
              <path d="M8 12l3 3 5-6" fill="none" stroke="var(--good)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h3>You're on the list!</h3>
            <p>
              We'll email <strong>{email}</strong> as soon as{" "}
              <strong>{product.name}</strong> is back in stock.
            </p>
            <button type="button" className="btn-add" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="notify-header">
              <img src={product.image} alt={product.name} className="notify-img" />
              <div>
                <p className="notify-label">Get notified when available</p>
                <h3>{product.name}</h3>
                <p className="notify-brand">{product.brand} &middot; {product.sku}</p>
              </div>
            </div>

            <form className="notify-form" onSubmit={handleSubmit}>
              <label htmlFor="notify-email">Email address</label>
              <input
                id="notify-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="chef@myrestaurant.com"
                autoFocus
              />
              <button type="submit" className="btn-add">
                Notify Me
              </button>
              <p className="notify-fine">
                We'll only use this to send a single back-in-stock alert for this item.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
