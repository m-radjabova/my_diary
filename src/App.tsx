import { Navigate, Route, Routes } from "react-router-dom";
import IsLoading from "./components/IsLoading";
import ProtectedRoute from "./components/ProtectedRoute";
import useContextPro from "./hooks/useContextPro";
import AuthPage from "./pages/auth/AuthPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import FavoritesPage from "./pages/favorites/FavoritesPage";
import ProfilePage from "./pages/profile/ProfilePage";
import ScrollToTop from "./components/ScrolToTop";

function RootRedirect() {
  const {
    state: { user, isLoading },
  } = useContextPro();

  if (isLoading) {
    return <IsLoading />;
  }

  return <Navigate to={user ? "/dashboard" : "/auth"} replace />;
}

function App() {
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/favorites"
        element={
          <ProtectedRoute>
            <FavoritesPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}

export default App;