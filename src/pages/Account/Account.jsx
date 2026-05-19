import React from 'react'
import './Account.css';
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { BiSolidLogOutCircle } from "react-icons/bi";
import { MdOutlineDashboardCustomize } from "react-icons/md";

import toast from 'react-hot-toast';
import { UserData } from '../../context/Usercontext';
import { useNavigate } from 'react-router-dom';


const Account = ({ user }) => {
   const {setIsAuth, setUser} = UserData();
   const navigate = useNavigate();

   const logoutHandler = () => {
    localStorage.clear();
    setUser(null)
    setIsAuth(false);
    toast.success("Logout successful");
   navigate("/login");
}

  return (
    <div>
       {user &&  (
       <div className="profile">
        <h2>My Profile</h2>
        <div className="profile-info">
            <p>
                <strong>Name:</strong> {user.name}
            </p>
            <p>
                <strong>Email:</strong> {user.email}
            </p>
            <button onClick={()=>navigate(`/${user._id}/dashboard`)} className="common-btn">
                <TbLayoutDashboardFilled /> Dashboard
            </button>

            {
                user.role === "admin" && (
                    <button onClick={()=>navigate(`/admin/dashboard`)} className="common-btn">
                <MdOutlineDashboardCustomize />Admin Dashboard
            </button>
                )}


            <button onClick={logoutHandler} className="common-btn-1" style={{ backgroundColor: "red" }}>
                <BiSolidLogOutCircle /> Logout
            </button>
        </div>
     </div> )}
    </div>
  )
}

export default Account
