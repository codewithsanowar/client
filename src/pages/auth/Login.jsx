import React, { useState } from 'react'
import './auth.css';
import { Link, useNavigate } from 'react-router-dom';
import { UserData } from '../../context/Usercontext';
import {CourseData} from '../../context/Coursecontext'; 







const Login = () => {
  const navigate = useNavigate();
  const { btnLoading, loginUser } = UserData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {fetchMyCourse} = CourseData();

  const submitHandler = async (e) => {
    e.preventDefault();
    await loginUser(email, password, navigate, fetchMyCourse);
  };
  return (
    <div className="auth-page">
        <div className="auth-form">
            <h2>Login</h2>
            <h3>Welcome back!</h3>
            <form onSubmit={submitHandler}>
               <label htmlFor="email">
                Email
               <input 
                 type="email" 
                 name="email"
                 required 
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
               />
               </label>
               <label htmlFor="password">
                Password
               <input 
                 type="password" 
                 name="password"
                 required 
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
               />
               </label>

               <button disabled={btnLoading} type='submit' className="common-btn">
                {btnLoading ? "logging in..." : "Login"}
                </button>
            </form>
            <p>
                Don't have an account? <Link to="/register">Sign Up</Link>
            </p>
        </div>

    </div>
  );
};

export default Login
