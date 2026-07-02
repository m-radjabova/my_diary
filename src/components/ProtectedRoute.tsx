import { Navigate } from "react-router-dom";
import useContextPro from "../hooks/useContextPro";
import IsLoading from "./IsLoading";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const {
    state: { user, isLoading },
  } = useContextPro();

  if (isLoading) {
    return <IsLoading />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}

export default ProtectedRoute;
