import React, { useEffect, useState } from 'react'
import "./AdminDasbhoard.css";
import {useNavigate} from "react-router-dom";
import Layout from "../utils/Layout.jsx";
import axios from 'axios';
import {server} from "../../config.js";
import "./AdminDasbhoard.enrolled.css"

const AdminDasbhoard = ({user}) => {
    const navigate = useNavigate();
    const isAdminUser = user?.role === "admin";

    useEffect(() => {
      if (user && !isAdminUser) navigate("/", { replace: true });
    }, [user, isAdminUser, navigate]);

    const [stats, setStats] = useState([]);


    async function fetchStats() {
      try {
        const {data} = await axios.get(`${server}/api/stats`,{
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        setStats(data.stats);
      } catch (error) {
        console.log(error);
      }
    }








    useEffect(() => {
      const run = async () => {
        await fetchStats();
      };
      run();
    }, []);

  return (

    <div>
       <Layout>
        <div className="main-comtain">
          <div className="box">
            <p>Total Courses</p>
            <p>{stats.totalCourses}</p>
          </div>
          <div className="box">
            <p>Total Lectures</p>
            <p>{stats.totalLectures}</p>
          </div>
          <div className="box">
            <p>Total Users</p>
            <p>{stats.totalUsers}</p>
          </div>
        </div>


       </Layout>
    </div>
  )
}

export default AdminDasbhoard

