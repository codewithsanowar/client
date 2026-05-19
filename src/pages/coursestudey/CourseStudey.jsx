import React, { useEffect } from 'react'
import "./CourseStudey.css";

import { Link, useNavigate, useParams } from 'react-router-dom'
import { CourseData } from '../../context/Coursecontext'
import { server } from '../../config';

const CourseStudey = ({ user }) => {
  const params = useParams();

  const { fetchSingleCourse, singleCourse: course } = CourseData();
  const navigate = useNavigate()

  const isAllowed = !(user && user.role !== "admin" && !user.subscription.includes(params.id));

  useEffect(() => {
    fetchSingleCourse(params.id);
  }, [fetchSingleCourse, params.id]);

  if (!isAllowed) return navigate("/");

  return (
    <>
      {course ? (
        <div className="course-study-page">
          <div className="course-card">
            <img src={`${server}/${course.Image?.replace(/\\/g, '/')}`} alt="" />

            <h2>{course.title}</h2>
            <h4>{course.description}</h4>

            <div className="course-info">
              <h5>by - {course.createBy}</h5>
              <h5>Duration - {course.duration} hours</h5>
            </div>

            <div className="lectures-cta">
              <div style={{ display: 'contents', alignItems: 'center', gap: '10px' }}>
                <Link to={`/lectures/${course._id}`} className="btn">
                  Video Lectures
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="course-study-loading">
          Loading...
        </div>
      )}
    </>
  );
}

export default CourseStudey





