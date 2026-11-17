import { useSelector, useDispatch } from "react-redux";
import {
  loginUser,
  registerUser,
  fetchCurrentUser,
  refreshSession,
  logoutUser,
  clearError,
} from "../state/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, accessToken, isAuthenticated, loading, initializing, error } =
    useSelector((state) => state.auth);

  return {
    user,
    accessToken,
    isAuthenticated,
    loading,
    initializing,
    error,
    login: (credentials) => dispatch(loginUser(credentials)),
    register: (userData) => dispatch(registerUser(userData)),
    loadUser: () => dispatch(fetchCurrentUser()),
    refresh: () => dispatch(refreshSession()),
    logout: () => dispatch(logoutUser()),
    clearAuthError: () => dispatch(clearError()),
  };
};

export default useAuth;
