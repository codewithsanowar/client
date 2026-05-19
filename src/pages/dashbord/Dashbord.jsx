import React from 'react'
import "./Dashbord.css";
import { CourseData } from '../../context/Coursecontext';
import CourseCard from '../../components/coursecard/CourseCard';

const Dashbord = () => {
    const { mycourse } = CourseData();
    return (
        <div className="student-dashbord">
            <h2>All Enrolled Courses</h2>
            <div className="dashbord-content">
                {mycourse && mycourse.length > 0 ? (
                    mycourse.map((e) =>
                        <CourseCard key={e._id} course={e} />)
                ) : (
                    <p>No course Enrolled yet</p>
                )}
            </div>
        </div>
    )
}

export default Dashbord
