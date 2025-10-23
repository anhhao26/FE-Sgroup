import * as React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface Props { children: React.ReactElement }

export default function PrivateRoute({ children }: Props) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}
