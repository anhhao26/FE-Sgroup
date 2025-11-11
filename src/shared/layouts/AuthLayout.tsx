import { useAuth } from "@/app/providers/AuthProvider";
import { Navigate, useLocation } from "react-router-dom";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <p>Loading application...</p>;
  }

  if (!isAuthenticated) {
    // Chuyển hướng đến trang login, lưu lại vị trí cũ
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Nếu đã đăng nhập, hiển thị nội dung
  return <>{children}</>;
}