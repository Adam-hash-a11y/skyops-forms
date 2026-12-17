import { Outlet } from "react-router-dom";
import { NotFound } from "../notFound/NotFound";
import { getToken } from "../../service/tokenStorage";

export const ProtectedRoute = () => {
  const isLoggedIn = getToken() !== null;

  return isLoggedIn ? <Outlet /> : <NotFound />;
};
