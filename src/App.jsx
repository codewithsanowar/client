import React from 'react'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/home/Home';
import Header from './components/header/header';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Verify from './pages/auth/Verify';
import Footer from './components/footer/Footer';
import Notes from './pages/Notes/notes';
import Account from './pages/Account/Account';
import { UserData } from './context/Usercontext';
import Loading from './components/loding/Loading';
import Courses from './pages/courses/courses';
import CourseDescription from "./pages/coursedescription/CourseDescription";
import PaymentSuccess from './pages/paymentsucces/PaymentSuccess';
import Dashbord from './pages/dashbord/Dashbord';
import CourseStudey from './pages/coursestudey/CourseStudey';
import Lecture from './pages/lecture/Lecture';
import AdminDasbhoard from './admin/Dashboard/AdminDasbhoard';
import AdminCourses from './admin/Courses/AdminCourses';
import AdminUsers from './admin/Users/AdminUsers';
import PremiumUser from './pages/premiumUser/PremiumUser';
import AdminPremiumUsers from './admin/PremiumUsers/AdminPremiumUsers';




import ErrorBoundary from './ErrorBoundary';
import Tutorials from './pages/Tutorials/tutorials';
import Contact from './pages/Contact Us/Contact';
import Contactinformation from './admin/contect information/Contactinformation';


const App = () => {
  const { isAuth, user, loading } = UserData();

  return (
    <ErrorBoundary>
    <>
    {loading ? (
      <Loading/>
    ) : (
      <BrowserRouter>
     <Header isAuth={isAuth}/>
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/notes" element={<Notes/>} />
      <Route path="/courses" element={<Courses/>} />
      <Route path="/tutorials" element={<Tutorials/>} />

      <Route 
      path="/account" 
      element={isAuth ? <Account user={user}/> : <Login/>} />

      <Route path="/login" element={isAuth ? <Home/> : <Login/>} />
      <Route path="/register" element={isAuth ? <Home/> : <Register/>} />
      <Route path="/verify" element={isAuth ? <Home/> : <Verify/>} />
      <Route path="/course/:id" element={isAuth? <CourseDescription/> : <Login/>} />
      <Route path="/payment-success/:id" element={isAuth?<PaymentSuccess user={user} />:<Login/>}/>
      <Route path="/admin/dashboard" element={isAuth ? <AdminDasbhoard user={user} />:<Login/>}  />
      <Route path="/:id/dashboard" element={isAuth?<Dashbord user={user} />:<Login/>}/>
      <Route path="/course/study/:id" element={isAuth?<CourseStudey user={user} />:<Login/>}/>
      <Route path="/lectures/:id" element={isAuth?<Lecture user={user} />:<Login/>}/>
      <Route path="/admin/course" element={isAuth?<AdminCourses user={user} />:<Login/>}/>
      <Route path="/admin/users" element={isAuth?<AdminUsers user={user} />:<Login/>}/>
      <Route path="/admin/premium-users" element={isAuth ? <AdminPremiumUsers user={user} /> : <Login/>} />
      <Route path="/premium-user" element={isAuth ? <PremiumUser user={user} /> : <Login/>} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin/Contactinformation" element={isAuth ? (user?.role === 'admin' ? <Contactinformation user={user} /> : <Login/>) : <Login/>}/>


     </Routes>



      <Footer />
     </BrowserRouter>
    )}
    </>
    </ErrorBoundary>
  )
}

export default App;
