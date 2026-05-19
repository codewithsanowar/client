import { createContext, useContext, useEffect, useState } from "react";
import api from '../utils/axios';
import toast, { Toaster } from 'react-hot-toast';

const Usercontext = createContext();

export const UsercontextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loginUser(email, password, navigate, fetchMyCourse) {
    setBtnLoading(true);
    try {
      const { data } = await api.post(`/api/user/login`, {
        email,
        password
      });
      toast.success(data.message);
      localStorage.setItem("token", data.token);
      setUser(data.user);
      setIsAuth(true);
      setBtnLoading(false);
      navigate("/");
      fetchMyCourse();
    } catch (error) {
      setBtnLoading(false);
      setIsAuth(false);
      toast.error(error.response?.data?.message || error.message);
    }
  }

  async function registerUser(name, email, password, navigate) {
    setBtnLoading(true);
    try {
      const { data } = await api.post(`/api/user/register`, {
        name,
        email,
        password
      });
      toast.success(data.message);
      localStorage.setItem("activationToken", data.activationToken);
      setBtnLoading(false);
      navigate("/verify");
    } catch (error) {
      setBtnLoading(false);
      toast.error(error.response?.data?.message || error.message);
    }
  }

  async function verifyOtp(otp, navigate) {
    setBtnLoading(true);
    try {
      const { data } = await api.post(`/api/user/verify-otp-activation-token`, {
        otp,
        activationToken: localStorage.getItem("activationToken")
      });
      toast.success(data.message);
      localStorage.setItem("token", data.token);
      localStorage.removeItem("activationToken");
      setUser(data.user);
      setIsAuth(true);
      setLoading(false);
      setBtnLoading(false);
      navigate("/");
    } catch (error) {
      setBtnLoading(false);
      toast.error(error.response?.data?.message || error.message);
    }
  }

  async function fetchUser() {
    try {
      const { data } = await api.get('/api/user/me');
      setIsAuth(true);
      setUser(data.user);
      setLoading(false);
    } catch (error) {
      // If token expired/invalid, do a soft logout (no hard redirect)
      if (error?.response?.status === 401) {
        localStorage.removeItem('token');
        setIsAuth(false);
        setUser(null);
        setLoading(false);
        return;
      }

      console.error('fetchUser error:', error);
      setLoading(false);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <Usercontext.Provider 
      value={{ 
        user, 
        setUser, 
        setIsAuth, 
        isAuth, 
        loginUser, 
        btnLoading, 
        loading,
        registerUser,
        verifyOtp,
        fetchUser,
      }}
    >
      {children}
      <Toaster />
    </Usercontext.Provider>
  );
};

export const UserData = () => useContext(Usercontext);
