import React, { useEffect, useMemo } from 'react'
import './courses.css';
import { CourseData } from '../../context/Coursecontext';

import CourseCard from '../../components/coursecard/CourseCard';
import Loading from '../../components/loding/Loading';
import { useLocation, useNavigate } from 'react-router-dom';

const Courses = () => {
  const { courses, loading, error } = CourseData();
  const location = useLocation();
  const navigate = useNavigate();

  const query = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return (params.get('query') || '').trim();
  }, [location.search]);

  const filteredCourses = useMemo(() => {
    if (!query) return courses;

    const q = query.toLowerCase();
    return (courses || []).filter((c) => (c?.title || '').toLowerCase().includes(q));
  }, [courses, query]);

  useEffect(() => {
    if (!query) return;
    if (loading) return;

    // Auto navigate only when there is an exact title match (case-insensitive)
    const exactMatches = (courses || []).filter(
      (c) => (c?.title || '').trim().toLowerCase() === query.toLowerCase()
    );

    if (exactMatches.length === 1) {
      navigate(`/course/${exactMatches[0]._id}`);
    }
  }, [query, loading, courses, navigate]);

  if (loading) {
    return (
      <div className='courses'>
        <h2>Available Courses</h2>
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className='courses'>
        <h2>Available Courses</h2>
        <div className="course-container">
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  const showEmptyMessage = filteredCourses.length === 0;

  return (
    <div className='courses'>
      <h2>Available Courses</h2>
      {showEmptyMessage ? (
        <div className="course-container">
          <p>{query ? `No courses found for "${query}"` : 'No courses available'}</p>
        </div>
      ) : (
        <div className="course-container">
          {filteredCourses.map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;

