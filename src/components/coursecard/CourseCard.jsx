import React, { useEffect, useRef, useState } from 'react';
import './CourseCard.css';
import { UserData } from '../../context/Usercontext';
import { CourseData } from '../../context/Coursecontext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../utils/axios.js';
import { server } from '../../config';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const { user, isAuth } = UserData();
  const { fetchCourses } = CourseData();

  const [thumbModalOpen, setThumbModalOpen] = useState(false);
  const thumbVideoRef = useRef(null);

  const normalizeServerPath = (p) => (p ? `${server}/${String(p).replace(/\\/g, '/')}` : null);

  const deleteHandler = async (id) => {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this course ')) return;

    try {
      const { data } = await api.delete(`/api/course/${id}`);
      toast.success(data.message);
      fetchCourses();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete course');
    }
  };

  const getHeightClass = () => {
    if (!isAuth || !user) return 'course-card';
    return user.role === 'admin' ? 'course-card admin-height' : 'course-card user-height';
  };

  const thumbSrc = normalizeServerPath(course?.thumbVideo);
  const imageSrc = normalizeServerPath(course?.Image);

  const openThumbModal = () => {
    if (!thumbSrc) return;
    // admins should not open modal
    if (user?.role === 'admin') return;
    setThumbModalOpen(true);
  };

  const closeThumbModal = () => setThumbModalOpen(false);

  useEffect(() => {
    if (!thumbModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeThumbModal();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [thumbModalOpen]);

  useEffect(() => {
    if (!thumbModalOpen) return;

    const v = thumbVideoRef.current;
    if (!v) return;

    // autoplay may be blocked by browser if not allowed
    v.play().catch(() => null);
  }, [thumbModalOpen]);

  const canStudy = () => {
    if (!isAuth) return false;
    if (!user || user.role === 'admin') return false;
    const subs = Array.isArray(user.subscription) ? user.subscription : [];
    return subs.includes(course?._id);
  };

  const handlePrimaryAction = () => {
    if (!isAuth) return navigate('/login');

    if (!user || user.role === 'admin') {
      return navigate(`/course/study/${course?._id}`);
    }

    if (canStudy()) return navigate(`/course/study/${course?._id}`);
    return navigate(`/course/${course?._id}`);
  };

  return (
    <div className={getHeightClass()}>
      <div className="image-wrapper">
        {thumbSrc ? (
          <div
            className="thumb-click-area"
            role="button"
            tabIndex={0}
            onClick={openThumbModal}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') openThumbModal();
            }}
          >
            {imageSrc ? (
              <img src={imageSrc} alt={course?.title} className="course-image" />
            ) : (
              <video
                className="course-thumb-video"
                src={thumbSrc}
                muted
                playsInline
                preload="metadata"
              />
            )}

            <div className="thumb-play-overlay" aria-hidden="true">
              <div className="thumb-play-button">▶</div>
            </div>
          </div>
        ) : (
          <img src={imageSrc} alt={course?.title} className="course-image" />
        )}

        {thumbModalOpen && thumbSrc && (
          <div
            className="thumb-modal-overlay"
            onMouseDown={(e) => {
              if (e.currentTarget === e.target) closeThumbModal();
            }}
          >
            <div className="thumb-modal" role="dialog" aria-modal="true">
              <button className="thumb-modal-close" type="button" onClick={closeThumbModal}>
                ×
              </button>

              <video
                className="thumb-modal-video"
                src={thumbSrc}
                controls
                autoPlay
                playsInline
                ref={thumbVideoRef}
              />
            </div>
          </div>
        )}
      </div>

      <div className="course-content">
        <h3>{course?.title}</h3>

        <p className="course-desc" title={course?.description}>
          {course?.description || 'No description available.'}
        </p>

        <div className="meta">
          <span>👨‍🏫 {course?.createdBy}</span>
          <span>🔎 Beginner</span>
        </div>

        <div className="meta">
          <span>⏱ {course?.duration}h</span>
        </div>

        <div className="price">₹{course?.price}</div>

        <button onClick={handlePrimaryAction} className="common-btn">
          {(!isAuth && 'View Course') || (user?.role === 'admin' ? 'Study' : canStudy() ? 'Study' : 'View Course')}
        </button>
      </div>

      {user && user.role === 'admin' && (
        <div className="admin-actions">
          <button type="button" onClick={() => deleteHandler(course?._id)} className="delete-btn">
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default CourseCard;

