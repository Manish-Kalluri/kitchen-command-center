import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  role: "chef" | "purchasing_manager";
  createdAt: string;
};

type OrderHistoryItem = {
  id: string;
  date: string;
  total: number;
  itemCount: number;
  status: "delivered" | "processing" | "shipped";
};

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  orders: OrderHistoryItem[];
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (data: SignupData) => { ok: boolean; error?: string };
  logout: () => void;
  changePassword: (current: string, next: string) => { ok: boolean; error?: string };
  updateProfile: (updates: Partial<Pick<User, "name" | "phone" | "company">>) => void;
};

type SignupData = {
  name: string;
  email: string;
  password: string;
  company: string;
  phone: string;
  role: User["role"];
};

const STORAGE_KEY = "jsilvert_users";
const SESSION_KEY = "jsilvert_session";

type StoredUser = User & { password: string };

const readUsers = (): StoredUser[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

const writeUsers = (users: StoredUser[]) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

const sampleOrders: OrderHistoryItem[] = [
  { id: "ORD-4821", date: "2026-04-05", total: 482.0, itemCount: 12, status: "delivered" },
  { id: "ORD-4790", date: "2026-04-02", total: 315.5, itemCount: 8, status: "delivered" },
  { id: "ORD-4756", date: "2026-03-28", total: 621.0, itemCount: 17, status: "delivered" },
];

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      try {
        const parsed: User = JSON.parse(session);
        setUser(parsed);
        setOrders(sampleOrders);
      } catch { /* empty */ }
    }
  }, []);

  const persist = (u: User) => {
    setUser(u);
    setOrders(sampleOrders);
    localStorage.setItem(SESSION_KEY, JSON.stringify(u));
  };

  const login = useCallback((email: string, password: string) => {
    const users = readUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );
    if (!found) return { ok: false, error: "Invalid email or password." };
    const { password: _, ...safe } = found;
    persist(safe);
    return { ok: true };
  }, []);

  const signup = useCallback((data: SignupData) => {
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { ok: false, error: "An account with this email already exists." };
    }
    const newUser: StoredUser = {
      id: `usr_${Date.now()}`,
      name: data.name,
      email: data.email,
      password: data.password,
      company: data.company,
      phone: data.phone,
      role: data.role,
      createdAt: new Date().toISOString(),
    };
    writeUsers([...users, newUser]);
    const { password: _, ...safe } = newUser;
    persist(safe);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setOrders([]);
    localStorage.removeItem(SESSION_KEY);
  }, []);

  const changePassword = useCallback(
    (current: string, next: string) => {
      if (!user) return { ok: false, error: "Not logged in." };
      const users = readUsers();
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx === -1) return { ok: false, error: "User not found." };
      if (users[idx].password !== current)
        return { ok: false, error: "Current password is incorrect." };
      users[idx].password = next;
      writeUsers(users);
      return { ok: true };
    },
    [user],
  );

  const updateProfile = useCallback(
    (updates: Partial<Pick<User, "name" | "phone" | "company">>) => {
      if (!user) return;
      const updated = { ...user, ...updates };
      setUser(updated);
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
      const users = readUsers();
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx !== -1) {
        users[idx] = { ...users[idx], ...updates };
        writeUsers(users);
      }
    },
    [user],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        orders,
        login,
        signup,
        logout,
        changePassword,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};
