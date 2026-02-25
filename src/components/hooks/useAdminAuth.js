import { useNavigate } from "react-router";
export const useAdminAuth = () => {
  const navigate = useNavigate();
  const envAdminToken = import.meta.env.VITE_ADMIN_TOKEN;
  const normalizeToken = (token) => {
    if (!token) return "";
    return String(token)
      .trim()
      .replace(/^['"]|['"]$/g, "");
  };
  const getAdminToken = () => {
    const fromEnv = normalizeToken(envAdminToken);
    const fromStorage = normalizeToken(localStorage.getItem("adminToken"));
    return fromEnv || fromStorage || "dev-token-123";
  };
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminTokenExpiry");
    navigate("/");
  };
  const handleBackToHome = () => {
    navigate("/");
  };
  return { getAdminToken, handleLogout, handleBackToHome };
};
