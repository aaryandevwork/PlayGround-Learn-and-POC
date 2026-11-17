import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser } from "../features/auth/state/authSlice";
import AppRoutes from "../routes/AppRoutes";

function App() {
  const dispatch = useDispatch();
  const { accessToken, user } = useSelector((state) => state.auth);

  useEffect(() => {
    // If access token exists in localStorage, hydrate user profile from backend
    if (accessToken && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, accessToken, user]);

  return (
    <div>
      <AppRoutes />
    </div>
  );
}

export default App;
