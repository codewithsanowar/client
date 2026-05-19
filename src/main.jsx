import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { UsercontextProvider } from './context/Usercontext';
import { CoursecontextProvider } from './context/Coursecontext';


/* server moved to config.js */


createRoot(document.getElementById('root')).render(
   <UsercontextProvider>
    <CoursecontextProvider>
       <App />
    </CoursecontextProvider>
 </UsercontextProvider>
);
