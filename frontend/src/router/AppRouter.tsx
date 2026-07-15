import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import GuestRoute from "../components/GuestRoute";
import DashboardPage from "../pages/DashboardPage";
import LoginView from "../views/LoginView";

export default function AppRouter() {
  return (
    <BrowserRouter>

        <Routes>

            <Route
                path="/login"
                element={
                    <GuestRoute>
                        <LoginView />
                    </GuestRoute>
                }
            />

            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

        </Routes>

    </BrowserRouter>
  );
}