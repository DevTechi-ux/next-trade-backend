import { createContext, useState, useEffect, useContext } from 'react';
import api from '../lib/api'; // Import our pre-configured axios instance

const AuthContext = createContext();

// Function to get initial user state from localStorage
const getInitialUser = () => {
  try {
    const storedUserInfo = localStorage.getItem('userInfo');
    return storedUserInfo ? JSON.parse(storedUserInfo) : null;
  } catch (error) {
    console.error("Failed to parse user info from localStorage", error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser);
  const [loading, setLoading] = useState(false); // No initial loading check needed, state is derived sync

  const login = async (email, password) => {
    try {
      setLoading(true);
      const { data } = await api.post('/users/login', { email, password });
      if (data) {
        localStorage.setItem('userInfo', JSON.stringify(data));
        setUser(data);
        setLoading(false);
        return { success: true, role: data.role };
      }
    } catch (error) {
      setLoading(false);
      const message = error.response?.data?.message || 'An error occurred during login.';
      console.error(message);
      return { success: false, message };
    }
  };

  const signup = async (name, email, password) => {
    try {
        setLoading(true);
        const { data } = await api.post('/users/register', { name, email, password });
        if (data) {
            // Automatically log the user in upon successful registration
            localStorage.setItem('userInfo', JSON.stringify(data));
            setUser(data);
            setLoading(false);
            return { success: true, role: data.role };
        }
    } catch (error) {
        setLoading(false);
        const message = error.response?.data?.message || 'An error occurred during sign up.';
        console.error(message);
        return { success: false, message };
    }
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    // Optionally, you can redirect here, but it's often better handled in the component that calls logout.
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
