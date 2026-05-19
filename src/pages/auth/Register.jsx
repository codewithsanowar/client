import React, { useState } from 'react';
import './auth.css';
import { Link, useNavigate } from 'react-router-dom';
import { UserData } from '../../context/Usercontext';



const Register = () => {
  const navigate = useNavigate();
  const { btnLoading, registerUser } = UserData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = async (e) => {
    e.preventDefault();
    await registerUser(name, email, password, navigate);
  };

  return (
    <div className="auth-page">
        <div className="auth-form">
            <h2>Welcome!</h2>
            <h3>Create your account</h3>
            <form onSubmit={submitHandler}>
               <label htmlFor="name">Name</label>
               <input 
               type="text" 
               id="name" 
               value={name} 
               onChange={(e) => setName(e.target.value)} 
               required 
               />

               <label htmlFor="email">Email</label>
               <input 
               type="email" 
               id="email" 
               value={email} 
               onChange={(e) => setEmail(e.target.value)} 
               required 
               />

               <label htmlFor="password">Password</label>
               <input 
               type="password" 
               id="password" 
               value={password} 
               onChange={(e) => setPassword(e.target.value)} 
               required 
               />

               <button disabled={btnLoading} type='submit' className="common-btn">
                 {btnLoading ? "Please Wait..." : "Sign Up"}
               </button>
            </form>
            <p>
                Have an account? <Link to="/login">Login</Link>
            </p>
        </div>

    </div>
  )
}

export default Register;
