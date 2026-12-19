import { useEffect, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser } from "../features/auth/state/authSlice";
import AppRoutes from "../routes/AppRoutes";

function App() {
  const dispatch = useDispatch();
  const { accessToken, user } = useSelector((state) => state.auth);
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    // If access token exists in localStorage, hydrate user profile from backend
    if (accessToken && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, accessToken, user]);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div>
      <AppRoutes />
    </div>
  );
}

export default App;
