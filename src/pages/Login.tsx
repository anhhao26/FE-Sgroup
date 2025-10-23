import * as React from "react";
import LoginForm from "@/components/login-form";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";

export default function LoginPage() {
  const { token } = useAuth();
  if (token) return <Navigate to="/dashboard" replace />;
  return <LoginForm />;
}
