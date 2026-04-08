import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { trackEvent } from "./analytics";
import { useAuth } from "./auth/AuthContext";
import ChatBot from "./chatbot/ChatBot";
import type { BotAction } from "./chatbot/engine";
import NotifyModal from "./components/NotifyModal";
import WishlistPanel from "./components/WishlistPanel";
import {
  categories,
  categorySlug,
  defaultRequisitionList,
  deliveryMinimum,
  products,
} from "./data";
import AccountPage from "./pages/AccountPage";
import CategoryPage from "./pages/CategoryPage";
import CheckoutPage from "./pages/CheckoutPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import { fuzzySearchProducts } from "./search";
import type { CartItem, Product, RequisitionItem } from "./types";

const money = (v: number) => `$${v.toFixed(2)}`;

const getCutoffSeconds = (): number => {
  const now = new Date();
  const cutoff = new Date(now);
  cutoff.setHours(18, 0, 0, 0);
  if (cutoff.getTime() <= now.getTime()) cutoff.setDate(cutoff.getDate() + 1);
  return Math.floor((cutoff.getTime() - now.getTime()) / 1000);
};

function App() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [inventory] = useState<Product[]>(products);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [requisition, setRequisition] =
    useState<RequisitionItem[]>(defaultRequisitionList);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(getCutoffSeconds());
  const [showCart, setShowCart] = useState(false);
  const [showReqPanel, setShowReqPanel] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [notifyProduct, setNotifyProduct] = useState<Product | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    trackEvent("delivery_timer_viewed");
    const id = window.setInterval(() => setSecondsLeft(getCutoffSeconds()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const start = performance.now();
    const id = window.setTimeout(() => {
      const results = fuzzySearchProducts(searchQuery, inventory);
      setSearchResults(results);
      trackEvent("search_query_submitted", { query: searchQuery });
      trackEvent("search_typeahead_latency_ms", {
        latencyMs: Math.round(performance.now() - start),
      });
    }, 180);
    return () => window.clearTimeout(id);
  }, [searchQuery, inventory]);

  const byId = useMemo(
    () =>
      inventory.reduce<Record<string, Product>>((m, p) => {
        m[p.id] = p;
        return m;
      }, {}),
    [inventory],
  );

  const cartLineCount = cart.reduce((s, l) => s + l.quantity, 0);
  const cartTotal = cart.reduce((s, l) => {
    const p = byId[l.productId];
    return p ? s + p.price * l.quantity : s;
  }, 0);

  useEffect(() => {
    trackEvent("cart_minimum_progress_viewed", {
      currentAmount: cartTotal,
      minimum: deliveryMinimum,
    });
  }, [cartTotal]);

  const timerH = Math.floor(secondsLeft / 3600);
  const timerM = Math.floor((secondsLeft % 3600) / 60);
  const timerS = secondsLeft % 60;

  const upsertCart = (productId: string, qty: number) => {
    setCart((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (!found) return [...prev, { productId, quantity: qty }];
      return prev
        .map((i) =>
          i.productId === productId
            ? { ...i, quantity: Math.max(0, i.quantity + qty) }
            : i,
        )
        .filter((i) => i.quantity > 0);
    });
  };

  const addToCart = useCallback(
    (productId: string, analyticsName?: "quick_reorder_add") => {
      const p = byId[productId];
      if (!p || p.inventoryStatus === "out_of_stock") return;
      upsertCart(productId, 1);
      if (analyticsName) trackEvent(analyticsName, { productId });
    },
    [byId],
  );

  const useSubstitute = useCallback(
    (productId: string) => {
      const p = byId[productId];
      if (!p?.substituteId) return;
      upsertCart(p.substituteId, 1);
      trackEvent("substitute_accepted", {
        replacedProductId: productId,
        substituteProductId: p.substituteId,
      });
    },
    [byId],
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  }, []);

  const handleNotifyMe = useCallback(
    (productId: string) => {
      const p = byId[productId];
      if (p) setNotifyProduct(p);
    },
    [byId],
  );

  const wishlistItems = useMemo(
    () => inventory.filter((p) => wishlist.has(p.id)),
    [inventory, wishlist],
  );

  const toggleReq = (id: string) =>
    setRequisition((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)),
    );

  const deleteSelectedReq = () => {
    const n = requisition.filter((i) => i.checked).length;
    if (!n) return;
    setRequisition((prev) => prev.filter((i) => !i.checked));
    trackEvent("requisition_bulk_delete", { deletedCount: n });
  };

  const handleBotAction = useCallback(
    (action: BotAction) => {
      if (action.type === "add") upsertCart(action.productId, 1);
      if (action.type === "remove") {
        setCart((prev) => prev.filter((i) => i.productId !== action.productId));
      }
    },
    [],
  );

  const minPct = Math.min(100, Math.round((cartTotal / deliveryMinimum) * 100));

  return (
    <>
      {/* ========== TOP UTILITY BAR ========== */}
      <div className="utility-bar">
        <div className="utility-inner">
          <span>
            {isAuthenticated
              ? <>Hi! {user?.name} &ndash; Let us know if you need <a href="#">help</a> with your order.</>
              : <>Welcome to Julius Silvert &ndash; <Link to="/login">Sign in</Link> or <Link to="/signup">create an account</Link>.</>
            }
          </span>
          <button
            type="button"
            className="utility-link"
            onClick={() => setShowReqPanel((v) => !v)}
          >
            My Order Guide
          </button>
        </div>
      </div>

      {/* ========== HEADER ========== */}
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="logo">
            <span className="logo-julius">Julius</span>
            <span className="logo-silvert">SILVERT</span>
            <span className="logo-est">Est. 1907</span>
          </Link>

          <div className="header-search">
            <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What can we help you find today?"
            />
            {searchResults.length > 0 && (
              <ul className="typeahead">
                {searchResults.map((r) => (
                  <li
                    key={r.id}
                    onClick={() => {
                      addToCart(r.id);
                      setSearchQuery("");
                    }}
                  >
                    <span className={`dot ${r.inventoryStatus}`} />
                    <span className="ta-name">{r.name}</span>
                    <span className="ta-meta">
                      {r.sku} &middot; {money(r.price)}/{r.unit}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="header-actions">
            {isAuthenticated ? (
              <div className="user-menu">
                <button
                  type="button"
                  className="icon-btn user-avatar-btn"
                  onClick={() => navigate("/account")}
                  aria-label="Account"
                  title={user?.name}
                >
                  <span className="header-avatar">
                    {user?.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                  </span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="icon-btn" aria-label="Sign In">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </Link>
            )}
            <button
              type="button"
              className="icon-btn wishlist-toggle"
              onClick={() => setShowWishlist((v) => !v)}
              aria-label="Wishlist"
            >
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill={wishlist.size > 0 ? "var(--bad)" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              {wishlist.size > 0 && (
                <span className="cart-badge">{wishlist.size}</span>
              )}
            </button>
            <button
              type="button"
              className="icon-btn cart-toggle"
              onClick={() => setShowCart((v) => !v)}
              aria-label="Cart"
            >
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M6 6h15l-1.5 9H7.5L6 6z" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="9" cy="20" r="1.5" fill="currentColor" />
                <circle cx="18" cy="20" r="1.5" fill="currentColor" />
              </svg>
              {cartLineCount > 0 && (
                <span className="cart-badge">{cartLineCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ========== CATEGORY NAV ========== */}
      <nav className="cat-nav">
        <div className="cat-inner">
          {categories.map((c) => (
            <Link key={c} to={`/category/${categorySlug(c)}`} className="cat-link">
              {c}
            </Link>
          ))}
        </div>
      </nav>

      {/* ========== DELIVERY TIMER ========== */}
      <div className="timer-strip" aria-live="polite">
        <span className="timer-pulse" />
        Order by 6:00 PM EST for next-day delivery &mdash;{" "}
        <strong>
          {timerH}h {String(timerM).padStart(2, "0")}m{" "}
          {String(timerS).padStart(2, "0")}s remaining
        </strong>
      </div>

      {/* ========== ROUTED CONTENT ========== */}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              inventory={inventory}
              byId={byId}
              cart={cart}
              wishlist={wishlist}
              onAddToCart={addToCart}
              onUseSubstitute={useSubstitute}
              onToggleWishlist={toggleWishlist}
              onNotifyMe={handleNotifyMe}
              onOpenReqPanel={() => setShowReqPanel(true)}
              onSetCategory={() => {}}
            />
          }
        />
        <Route
          path="/category/:slug"
          element={
            <CategoryPage
              byId={byId}
              cart={cart}
              wishlist={wishlist}
              onAddToCart={(id) => addToCart(id)}
              onUseSubstitute={useSubstitute}
              onToggleWishlist={toggleWishlist}
              onNotifyMe={handleNotifyMe}
            />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route
          path="/account"
          element={isAuthenticated ? <AccountPage /> : <LoginPage />}
        />
        <Route
          path="/checkout"
          element={
            isAuthenticated ? (
              <CheckoutPage
                cart={cart}
                byId={byId}
                deliveryMinimum={deliveryMinimum}
                onClearCart={() => setCart([])}
              />
            ) : (
              <LoginPage />
            )
          }
        />
      </Routes>

      {/* ========== WISHLIST PANEL ========== */}
      {showWishlist && (
        <WishlistPanel
          items={wishlistItems}
          onClose={() => setShowWishlist(false)}
          onRemove={toggleWishlist}
          onAddToCart={(id) => addToCart(id)}
        />
      )}

      {/* ========== NOTIFY MODAL ========== */}
      {notifyProduct && (
        <NotifyModal
          product={notifyProduct}
          onClose={() => setNotifyProduct(null)}
        />
      )}

      {/* ========== REQUISITION PANEL ========== */}
      {showReqPanel && (
        <aside className="req-panel">
          <div className="req-panel-header">
            <h2>My Order Guide</h2>
            <button type="button" className="close-btn" onClick={() => setShowReqPanel(false)}>
              &times;
            </button>
          </div>
          {requisition.length === 0 && <p className="req-empty">List is empty.</p>}
          {requisition.map((item) => (
            <label key={item.id} className="req-row">
              <input type="checkbox" checked={item.checked} onChange={() => toggleReq(item.id)} />
              <span>{item.name}</span>
            </label>
          ))}
          {requisition.some((i) => i.checked) && (
            <button type="button" className="btn-delete" onClick={deleteSelectedReq}>
              Delete Selected
            </button>
          )}
        </aside>
      )}

      {/* ========== MINI CART FLYOUT ========== */}
      {showCart && (
        <aside className="cart-panel">
          <div className="cart-panel-header">
            <h2>Your Cart ({cartLineCount})</h2>
            <button type="button" className="close-btn" onClick={() => setShowCart(false)}>
              &times;
            </button>
          </div>
          <div className="cart-minimum">
            <div className="min-bar-track">
              <div className="min-bar-fill" style={{ width: `${minPct}%` }} />
            </div>
            <p className="min-label">
              {money(cartTotal)} / {money(deliveryMinimum)} Delivery Minimum
              {cartTotal >= deliveryMinimum ? " \u2014 Met!" : ""}
            </p>
          </div>
          {cart.length === 0 && <p className="cart-empty">Cart is empty.</p>}
          {cart.map((line) => {
            const p = byId[line.productId];
            if (!p) return null;
            return (
              <div key={line.productId} className="cart-line">
                <img src={p.image} alt={p.name} className="cart-thumb" />
                <div className="cart-line-info">
                  <span className="cl-name">{p.name}</span>
                  <span className="cl-price">
                    {money(p.price)} &times; {line.quantity}
                  </span>
                </div>
                <div className="cart-line-actions">
                  <button type="button" onClick={() => upsertCart(p.id, -1)}>&minus;</button>
                  <span>{line.quantity}</span>
                  <button type="button" onClick={() => upsertCart(p.id, 1)}>+</button>
                </div>
              </div>
            );
          })}
          {cart.length > 0 && (
            <button
              type="button"
              className="btn-checkout"
              onClick={() => {
                setShowCart(false);
                if (isAuthenticated) navigate("/checkout");
                else navigate("/login");
              }}
            >
              Proceed to Checkout &mdash; {money(cartTotal)}
            </button>
          )}
        </aside>
      )}

      {/* ========== FOOTER ========== */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-col">
            <h4>Support</h4>
            <p>Phone: (215) 455-1600</p>
            <p>custservice@juliussilvert.com</p>
            <p>ecommerce@juliussilvert.com</p>
          </div>
          <div className="footer-col">
            <h4>Ordering</h4>
            <p>Orders by 6 PM EST for next-day delivery</p>
            <p>Custom pricing on your account</p>
            <p>Reorder from past purchases</p>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <p>Payment terms unchanged</p>
            <p>Contact your sales rep anytime</p>
            <p>Requisition lists for seasonal planning</p>
          </div>
        </div>
        <div className="footer-bottom">
          Copyright &copy; Julius Silvert &middot; All rights reserved
        </div>
      </footer>

      <ChatBot
        inventory={inventory}
        cart={cart}
        byId={byId}
        deliveryMinimum={deliveryMinimum}
        onAction={handleBotAction}
      />
    </>
  );
}

export default App;
