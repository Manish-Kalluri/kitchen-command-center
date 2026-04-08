import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import type { CartItem, Product } from "../types";

const money = (v: number) => `$${v.toFixed(2)}`;

type Props = {
  cart: CartItem[];
  byId: Record<string, Product>;
  deliveryMinimum: number;
  onClearCart: () => void;
};

export default function CheckoutPage({ cart, byId, deliveryMinimum, onClearCart }: Props) {
  const { user } = useAuth();
  const [step, setStep] = useState<"review" | "payment" | "confirmed">("review");

  const [shipping, setShipping] = useState({
    address: "",
    city: "",
    state: "",
    zip: "",
    notes: "",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    nameOnCard: user?.name ?? "",
  });

  const setS = (k: string, v: string) => setShipping((p) => ({ ...p, [k]: v }));
  const setP = (k: string, v: string) => setPayment((p) => ({ ...p, [k]: v }));

  const subtotal = cart.reduce((s, l) => {
    const p = byId[l.productId];
    return p ? s + p.price * l.quantity : s;
  }, 0);

  const tax = subtotal * 0.06;
  const total = subtotal + tax;
  const meetsMin = subtotal >= deliveryMinimum;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("confirmed");
    onClearCart();
  };

  if (cart.length === 0 && step !== "confirmed") {
    return (
      <div className="checkout-page">
        <div className="ck-inner">
          <h1>Checkout</h1>
          <p className="ck-empty">Your cart is empty.</p>
          <Link to="/" className="auth-link">&larr; Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (step === "confirmed") {
    return (
      <div className="checkout-page">
        <div className="ck-inner ck-confirmed">
          <svg viewBox="0 0 24 24" width="64" height="64" className="ck-check-icon">
            <circle cx="12" cy="12" r="10" fill="none" stroke="var(--good)" strokeWidth="2" />
            <path d="M8 12l3 3 5-6" fill="none" stroke="var(--good)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1>Order Confirmed!</h1>
          <p>Order <strong>ORD-{Math.floor(Math.random() * 9000 + 1000)}</strong> has been placed.</p>
          <p>You'll receive a confirmation email at <strong>{user?.email}</strong>.</p>
          <p className="ck-delivery-note">
            Orders placed before 6 PM EST ship next business day.
          </p>
          <div className="ck-confirmed-actions">
            <Link to="/" className="auth-submit" style={{ textDecoration: "none", textAlign: "center" }}>
              Continue Shopping
            </Link>
            <Link to="/account" className="auth-link">View Order History</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="ck-inner">
        <h1>Checkout</h1>

        <div className="ck-grid">
          {/* Left - forms */}
          <div className="ck-forms">
            {/* Step indicator */}
            <div className="ck-steps">
              <span className={`ck-step ${step === "review" ? "active" : ""}`}>1. Review</span>
              <span className={`ck-step ${step === "payment" ? "active" : ""}`}>2. Payment</span>
            </div>

            {step === "review" && (
              <section className="ck-section">
                <h3>Shipping Address</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep("payment");
                  }}
                  className="acct-form"
                >
                  <label htmlFor="ck-addr">Street Address</label>
                  <input id="ck-addr" required value={shipping.address} onChange={(e) => setS("address", e.target.value)} placeholder="123 Market St" />

                  <div className="auth-row">
                    <div className="auth-field">
                      <label htmlFor="ck-city">City</label>
                      <input id="ck-city" required value={shipping.city} onChange={(e) => setS("city", e.target.value)} placeholder="Philadelphia" />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="ck-state">State</label>
                      <input id="ck-state" required value={shipping.state} onChange={(e) => setS("state", e.target.value)} placeholder="PA" maxLength={2} />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="ck-zip">ZIP</label>
                      <input id="ck-zip" required value={shipping.zip} onChange={(e) => setS("zip", e.target.value)} placeholder="19103" />
                    </div>
                  </div>

                  <label htmlFor="ck-notes">Delivery Notes (optional)</label>
                  <textarea id="ck-notes" rows={2} value={shipping.notes} onChange={(e) => setS("notes", e.target.value)} placeholder="Loading dock, side entrance, etc." />

                  <button type="submit" className="auth-submit" disabled={!meetsMin}>
                    {meetsMin ? "Continue to Payment" : `Minimum $${deliveryMinimum} not met`}
                  </button>
                </form>
              </section>
            )}

            {step === "payment" && (
              <section className="ck-section">
                <h3>Payment Details</h3>
                <form onSubmit={handlePlaceOrder} className="acct-form">
                  <label htmlFor="ck-card">Card Number</label>
                  <input id="ck-card" required value={payment.cardNumber} onChange={(e) => setP("cardNumber", e.target.value)} placeholder="4242 4242 4242 4242" maxLength={19} />

                  <div className="auth-row">
                    <div className="auth-field">
                      <label htmlFor="ck-exp">Expiry</label>
                      <input id="ck-exp" required value={payment.expiry} onChange={(e) => setP("expiry", e.target.value)} placeholder="MM/YY" maxLength={5} />
                    </div>
                    <div className="auth-field">
                      <label htmlFor="ck-cvv">CVV</label>
                      <input id="ck-cvv" required type="password" value={payment.cvv} onChange={(e) => setP("cvv", e.target.value)} placeholder="***" maxLength={4} />
                    </div>
                  </div>

                  <label htmlFor="ck-name">Name on Card</label>
                  <input id="ck-name" required value={payment.nameOnCard} onChange={(e) => setP("nameOnCard", e.target.value)} />

                  <div className="ck-payment-actions">
                    <button type="button" className="btn-back" onClick={() => setStep("review")}>
                      &larr; Back
                    </button>
                    <button type="submit" className="auth-submit">
                      Place Order &mdash; {money(total)}
                    </button>
                  </div>
                </form>
              </section>
            )}
          </div>

          {/* Right - order summary */}
          <aside className="ck-summary">
            <h3>Order Summary</h3>
            {cart.map((line) => {
              const p = byId[line.productId];
              if (!p) return null;
              return (
                <div key={line.productId} className="ck-line">
                  <img src={p.image} alt={p.name} className="ck-thumb" />
                  <div className="ck-line-info">
                    <span className="ck-line-name">{p.name}</span>
                    <span className="ck-line-meta">{p.unit} &times; {line.quantity}</span>
                  </div>
                  <span className="ck-line-price">{money(p.price * line.quantity)}</span>
                </div>
              );
            })}
            <div className="ck-totals">
              <div className="ck-tot-row">
                <span>Subtotal</span><span>{money(subtotal)}</span>
              </div>
              <div className="ck-tot-row">
                <span>Tax (6%)</span><span>{money(tax)}</span>
              </div>
              <div className="ck-tot-row ck-grand">
                <span>Total</span><span>{money(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
