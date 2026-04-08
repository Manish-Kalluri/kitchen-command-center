import { useState } from "react";
import { useAuth } from "../auth/AuthContext";

const money = (v: number) => `$${v.toFixed(2)}`;

const statusColors: Record<string, string> = {
  delivered: "var(--good)",
  processing: "var(--warn)",
  shipped: "var(--accent-blue)",
};

export default function AccountPage() {
  const { user, orders, changePassword, updateProfile, logout } = useAuth();
  const [tab, setTab] = useState<"profile" | "orders" | "password">("profile");

  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [company, setCompany] = useState(user?.company ?? "");
  const [profileMsg, setProfileMsg] = useState("");

  const [curPw, setCurPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const [pwError, setPwError] = useState(false);

  if (!user) return null;

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, company });
    setProfileMsg("Profile updated successfully.");
    setTimeout(() => setProfileMsg(""), 3000);
  };

  const savePw = (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg("");
    setPwError(false);
    if (newPw.length < 6) {
      setPwMsg("New password must be at least 6 characters.");
      setPwError(true);
      return;
    }
    if (newPw !== confirmPw) {
      setPwMsg("Passwords do not match.");
      setPwError(true);
      return;
    }
    const result = changePassword(curPw, newPw);
    if (result.ok) {
      setPwMsg("Password changed successfully.");
      setCurPw("");
      setNewPw("");
      setConfirmPw("");
    } else {
      setPwMsg(result.error ?? "Failed.");
      setPwError(true);
    }
  };

  return (
    <div className="account-page">
      <div className="acct-inner">
        <div className="acct-sidebar">
          <div className="acct-avatar">
            {user.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)}
          </div>
          <h2>{user.name}</h2>
          <p className="acct-email">{user.email}</p>
          <p className="acct-company">{user.company}</p>

          <nav className="acct-nav">
            <button type="button" className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>
              My Details
            </button>
            <button type="button" className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>
              Order History
            </button>
            <button type="button" className={tab === "password" ? "active" : ""} onClick={() => setTab("password")}>
              Change Password
            </button>
          </nav>

          <button type="button" className="btn-logout" onClick={logout}>
            Sign Out
          </button>
        </div>

        <div className="acct-content">
          {/* ---- Profile Tab ---- */}
          {tab === "profile" && (
            <section>
              <h3>My Details</h3>
              {profileMsg && <div className="acct-success">{profileMsg}</div>}
              <form className="acct-form" onSubmit={saveProfile}>
                <label htmlFor="p-name">Full Name</label>
                <input id="p-name" value={name} onChange={(e) => setName(e.target.value)} />

                <label htmlFor="p-email">Email</label>
                <input id="p-email" value={user.email} disabled />

                <label htmlFor="p-company">Company</label>
                <input id="p-company" value={company} onChange={(e) => setCompany(e.target.value)} />

                <label htmlFor="p-phone">Phone</label>
                <input id="p-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />

                <label>Role</label>
                <input value={user.role === "chef" ? "Executive Chef / Sous Chef" : "Purchasing Manager"} disabled />

                <label>Member Since</label>
                <input value={new Date(user.createdAt).toLocaleDateString()} disabled />

                <button type="submit" className="auth-submit">Save Changes</button>
              </form>
            </section>
          )}

          {/* ---- Orders Tab ---- */}
          {tab === "orders" && (
            <section>
              <h3>Order History</h3>
              {orders.length === 0 ? (
                <p className="acct-empty">No orders yet.</p>
              ) : (
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Date</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="order-id">{o.id}</td>
                        <td>{o.date}</td>
                        <td>{o.itemCount}</td>
                        <td>{money(o.total)}</td>
                        <td>
                          <span
                            className="order-status"
                            style={{ color: statusColors[o.status] }}
                          >
                            {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          )}

          {/* ---- Password Tab ---- */}
          {tab === "password" && (
            <section>
              <h3>Change Password</h3>
              {pwMsg && (
                <div className={pwError ? "acct-error" : "acct-success"}>{pwMsg}</div>
              )}
              <form className="acct-form" onSubmit={savePw}>
                <label htmlFor="pw-cur">Current Password</label>
                <input id="pw-cur" type="password" required value={curPw} onChange={(e) => setCurPw(e.target.value)} />

                <label htmlFor="pw-new">New Password</label>
                <input id="pw-new" type="password" required value={newPw} onChange={(e) => setNewPw(e.target.value)} placeholder="Min 6 characters" />

                <label htmlFor="pw-confirm">Confirm New Password</label>
                <input id="pw-confirm" type="password" required value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} />

                <button type="submit" className="auth-submit">Update Password</button>
              </form>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
