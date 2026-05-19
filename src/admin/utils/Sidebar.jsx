import React from 'react'
import "./Common.css";
import { Link } from 'react-router-dom';

import { GoHomeFill } from "react-icons/go";
import { FaBookMedical } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa6";
import { AiOutlineLogout } from "react-icons/ai";
import { FaPlus } from "react-icons/fa";
import { MdOutlineContactMail } from "react-icons/md";

import { UserData } from '../../context/Usercontext';

const Sidebar = () => {
    const { user } = UserData();
    return (
        <div className='sidebar'>
            <ul>
                <li>
                    <Link to={'/admin/dashboard'}>
                        <div className="icon">
                            <GoHomeFill />
                        </div>
                        <span>Home</span>
                    </Link>
                </li>

                <li>
                    <Link to={'/admin/course'}>
                        <div className="icon">
                            <FaBookMedical />
                        </div>
                        <span>Courses</span>
                    </Link>
                </li>

                <li>
                    <Link to={'/admin/course?add=1'}>
                        <div className="icon">
                            <FaPlus />
                        </div>
                        <span>Add Course</span>
                    </Link>
                </li>

                {user?.mainrole === 'superadmin' && (
                  <>
                    <li>
                      <Link to={'/admin/users'}>
                        <div className="icon">
                          <FaUserGraduate />
                        </div>
                        <span>Users</span>
                      </Link>
                    </li>

                    <li>
                      <Link to={'/admin/premium-users'}>
                        <div className="icon">
                          <FaUserGraduate />
                        </div>
                        <span>Premium Users</span>
                      </Link>
                    </li>

                    <li>
                      <Link to={'/admin/Contactinformation'}>
                        <div className="icon">
                          <MdOutlineContactMail />
                        </div>
                        <span>User Contact</span>
                      </Link>
                    </li>
                  </>
                )}


                <li>
                    <Link to={'/account'}>
                        <div className="icon">
                            <AiOutlineLogout />
                        </div>
                        <span>Logout</span>
                    </Link>
                </li>

            </ul>
        </div>
    )
}

export default Sidebar














