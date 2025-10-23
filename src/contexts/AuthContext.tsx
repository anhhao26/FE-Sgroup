import * as React from "react";

type User = {
  email: string;
} | null;

type AuthContextType = {
  user: User;
  token: string | null;
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
};

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "hi2.auth";

function readStorage(): { token: string | null; user: User } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { token: null, user: null };
    return JSON.parse(raw);
  } catch {
    return { token: null, user: null };
  }
}

function writeStorage(token: string | null, user: User) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
  } catch {}
}

export const AuthProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const initial = readStorage();
  const [token, setToken] = React.useState<string | null>(initial.token);
  const [user, setUser] = React.useState<User>(initial.user);

  React.useEffect(() => {
    writeStorage(token, user);
  }, [token, user]);

  const login = async (email: string, password: string) => {
    try {
      // try real backend
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return { ok: false, message: data?.message || `HTTP ${res.status}` };
      }

      const data = await res.json().catch(() => ({}));
      const tk = data?.token ?? null;
      const u = data?.user ? { email: data.user.email } : { email };
      setToken(tk);
      setUser(u);
      return { ok: true };
    } catch (err) {
      // fallback: accept any email with '@' and password length >= 4
      if (email.includes("@") && password.length >= 4) {
        const fakeToken = "fake-token-" + Math.random().toString(36).substring(2, 10);
        setToken(fakeToken);
        setUser({ email });
        return { ok: true };
      }
      return { ok: false, message: "Cannot reach server. Check API or credentials." };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
