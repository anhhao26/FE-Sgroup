import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import AuthLayout from "../shared/layouts/AuthLayout"; 

const LoginPage = lazy(() => import("../pages/login/ui/LoginPage"));
const DashboardPage = lazy(() => import("../pages/dashboard/DashBoardPage"));

export default function App() {
  return (
    <BrowserRouter basename="/SGroup-Frontend-Expertise-/">
      <Suspense fallback={<div>Loading Page...</div>}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <AuthLayout>
                <DashboardPage />
              </AuthLayout>
            }
          />
          {/* Route mặc định */}
          <Route
            path="/"
            element={
              <AuthLayout>
                <DashboardPage />
              </AuthLayout>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}