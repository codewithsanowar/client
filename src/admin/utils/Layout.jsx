import React from 'react'
import Sidebar from "./Sidebar";
import "./Common.css";

const Layout = ({children}) => {
  return (
    <div className='dasbhoard-admin'>
        <Sidebar/>
        <div className="content">{children}</div>
    </div>
  )
}

export default Layout
