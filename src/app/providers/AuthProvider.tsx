import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
  } from "react";
  import api from "@/shared/api/axios.interceptor";
  
  interface User {
    id: number;
    fullName: string;
    email: string;
  }
  
  interface AuthContextType {
    isAuthenticated: boolean;
    user: User | null;
    isLoading: boolean;
  }
  
  const AuthContext = createContext<AuthContextType | null>(null);
  
  export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true); // Bắt đầu ở trạng thái loading
  
    useEffect(() => {
      const checkAuth = async () => {
        const token = localStorage.getItem("accessToken");
        if (!token) {
          setIsLoading(false);
          return;
        }
  
        try {
          // Dùng interceptor để gọi
          // Interceptor sẽ tự động xử lý refresh token nếu cần
          const res = await api.get("/auth/me");
          setUser(res.data);
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Auth check failed", error);
          // Interceptor đã xử lý việc đăng xuất nếu refresh thất bại
          setIsAuthenticated(false);
          setUser(null);
        } finally {
          setIsLoading(false);
        }
      };
  
      checkAuth();
    }, []);
  
    return (
      <AuthContext.Provider value={{ isAuthenticated, user, isLoading }}>
        {children}
      </AuthContext.Provider>
    );
  };
  
  // Hook để sử dụng context
  export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
      throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
  };