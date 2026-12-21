import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import store from './app/store'
import { setAuthHandlers } from './config/axiosInstance'
import { setCredentials, logout } from './features/auth/state/authSlice'
import './index.css'
import App from './app/App'

setAuthHandlers({
  onTokenRefreshed: ({ user, accessToken }) => {
    const existingUser = store.getState().auth.user;
    store.dispatch(
      setCredentials({
        user: user || existingUser,
        accessToken,
      })
    );
  },
  onAuthFailed: () => {
    store.dispatch(logout());
  },
});

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <App />
    </Provider>
)
