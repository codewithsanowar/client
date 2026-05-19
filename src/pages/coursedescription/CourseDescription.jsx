import React, { useEffect, useMemo, useRef, useState } from "react";

import "./CourseDescription.css";
import { useParams, useNavigate } from "react-router-dom";
import { CourseData } from "../../context/Coursecontext";
import { UserData } from "../../context/Usercontext";
import { server } from "../../config";
import api from "../../utils/axios";
import toast from "react-hot-toast";
import Loading from "../../components/loding/Loading";

import {
  FaPlay,
  FaClock,
  FaUserGraduate,
  FaStar,
  FaCheckCircle,
  FaVideo,
  FaInfinity,
  FaMobileAlt,
} from "react-icons/fa";

const CourseDescription = () => {
  const { id } = useParams();

  const {
    singleCourse,
    fetchSingleCourse,
    courseLoading,
    lectures,
    fetchCourseLectures,
    error,
    lecturesError,
    fetchCourses,
    fetchMyCourse,
  } = CourseData();

  const { user, isAuth, fetchUser } = UserData();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [isPlayingThumbVideo, setIsPlayingThumbVideo] = useState(false);
  const [activeModule, setActiveModule] = useState(null);
  const curriculumRef = useRef(null);
  const shouldAutoScroll = useMemo(() => true, []);



  useEffect(() => {
    if (id) {
      fetchSingleCourse(id);

      if (isAuth && user) {
        fetchCourseLectures(id);
      }
    }
  }, [id, fetchSingleCourse, fetchCourseLectures, isAuth, user]);

  useEffect(() => {
    if (!shouldAutoScroll) return;
    if (courseLoading) return;
    if (!singleCourse) return;
    if (!curriculumRef.current) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")
      .matches;

    // wait a tick so layout is complete
    const t = window.setTimeout(() => {
      curriculumRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }, 50);

    return () => window.clearTimeout(t);
  }, [courseLoading, singleCourse, shouldAutoScroll]);


  const handleCheckout = async () => {
    setLoading(true);

    try {
      const {
        data: { order },
      } = await api.post(`/api/course/checkout/${id}`, {});

      const options = {
        key: "rzp_test_ShRd5eQk7XJDzC",
        amount: order.amount,
        currency: "INR",
        name: "CodeWithSanowar",
        description: "Learn with us",
        order_id: order.id,

        handler: async function (response) {
          const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
          } = response;

          try {
            const { data } = await api.post(`/api/verification/${id}`, {
              razorpay_order_id,
              razorpay_payment_id,
              razorpay_signature,
              courseId: id,
            });

            await fetchUser();
            await fetchCourses();
            await fetchMyCourse();

            toast.success(data.message);

            navigate(`/payment-success/${razorpay_payment_id}`);
          } catch (error) {
            toast.error(
              error.response?.data?.message ||
                "Payment verification failed"
            );
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },

        theme: {
          color: "#7c3aed",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to initiate checkout"
      );
    }

    setLoading(false);
  };

  if (courseLoading) return <Loading />;

  if (error) return <div className="error">{error}</div>;

  if (!singleCourse) return <div>Course not found</div>;

  const isSubscribed = user?.subscription?.includes(singleCourse._id);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="course-page">

          {/* HERO SECTION */}
          <div className="hero-section">

            <div className="hero-left">

              <span className="course-badge">
                Best Seller Course
              </span>

              <h1>{singleCourse.title}</h1>

              <p className="hero-description">
                {singleCourse.description}
              </p>

              <div className="hero-stats">

                <div className="stat-box">
                  <FaClock />
                  <span>{singleCourse.duration} Hours</span>
                </div>

                <div className="stat-box">
                  <FaUserGraduate />
                  <span>2500+ Students</span>
                </div>

                <div className="stat-box">
                  <FaStar />
                  <span>4.9 Rating</span>
                </div>

              </div>

              <div className="hero-buttons">

                {!isSubscribed && isAuth && (
                  <button
                    onClick={handleCheckout}
                    className="enroll-btn"
                  >
                     Click here and Buy This Course - ₹{singleCourse.price}
                  </button>
                )}

                {isSubscribed && (
                  <button className="continue-btn">
                    Continue Learning
                  </button>
                )}

              </div>

            </div>

            <div className="hero-right">

              <div className="image-card">

                <img
                  src={`${server}/${singleCourse.Image?.replace(
                    /\\/g,
                    "/"
                  )}`}
                  alt={singleCourse.title}
                  className="course-image"
                />
                

                

                <div className="price-tag">
                  ₹{singleCourse.price}
                </div>

              </div>

            </div>

          </div>

          {/* MAIN CONTENT */}
          <div className="main-content">

            {/* LEFT */}
            <div className="left-content">

              {/* ABOUT */}
              <div className="glass-card">

                <h2>About This Course</h2>

                <p>
                  {singleCourse.description ||
                    "No description available."}
                </p>

              </div>

              {/* THUMB VIDEO */}
              {singleCourse?.thumbVideo && (
                <div className="glass-card">

                  <h2>Course Preview</h2>

                  <div className="preview-container">

                    {!isPlayingThumbVideo ? (
                      <>
                        <img
                          className="preview-image"
                          src={`${server}/${singleCourse.Image?.replace(
                            /\\/g,
                            "/"
                          )}`}
                          alt={singleCourse.title}
                        />

                        <button
                          className="play-btn"
                          onClick={() =>
                            setIsPlayingThumbVideo(true)
                          }
                        >
                          <FaPlay />
                        </button>
                      </>
                    ) : (
                      <div className="video-wrapper">

                        <video
                          className="preview-video"
                          src={`${server}/${singleCourse.thumbVideo.replace(
                            /\\/g,
                            "/"
                          )}`}
                          controls
                          autoPlay
                        />

                        <button
                          className="close-video-btn"
                          onClick={() =>
                            setIsPlayingThumbVideo(false)
                          }
                        >
                          Close Preview
                        </button>

                      </div>
                    )}

                  </div>

                </div>
              )}

              {/* CURRICULUM */}
              <div className="glass-card course-curriculum-anchor" ref={curriculumRef}>

                <h2>Course Curriculum</h2>



                {lecturesError ? (
                  <p>{lecturesError}</p>
                ) : lectures.length > 0 ? (
                  (() => {
                    const modules = Array.from(
                      lectures.reduce((acc, lec) => {
                        const n = Number(lec.moduleNumber);
                        if (!Number.isFinite(n)) return acc;
                        acc.add(n);
                        return acc;
                      }, new Set())
                    ).sort((a, b) => a - b);

                    const safeModules = modules.length
                      ? modules
                      : [1];

                    return (
                      <div className="module-list">
                        {safeModules.map((m) => {
                          const moduleLectures = lectures
                            .filter((e) => Number(e.moduleNumber) === Number(m))
                            .slice()
                            .sort(
                              (a, b) =>
                                Number(a.moduleNumber) - Number(b.moduleNumber)
                            );

                          const isOpen = activeModule === m;

                          return (
                            <div
                              key={m}
                              className={`module-card ${isOpen ? "open" : ""}`}
                            >
                              <button
                                type="button"
                                className={`module-btn ${isOpen ? "active" : ""}`}
                                onClick={() =>
                                  setActiveModule((prev) => (prev === m ? null : m))
                                }
                              >
                                <span className="module-icon">📚</span>
                                <span className="module-title">Module {m}</span>
                                <span className="module-count">
                                  {moduleLectures.length} lectures
                                </span>
                              </button>

                              <div
                                className={`module-dropdown ${isOpen ? "show" : ""}`}
                              >
                                {moduleLectures.length > 0 ? (
                                  <div className="module-lecture-list">
                                    {moduleLectures.map((lecture) => (
                                      <div
                                        key={lecture._id}
                                        className={`module-lecture-card ${lecture.videoUrl ? "has-video" : ""}`}
                                      >
                                        <div className="module-lecture-left">
                                          <div className="module-lecture-bullet" />
                                          <div>
                                            <h4>{lecture.title}</h4>
                                            <p>HD Video Lecture</p>
                                          </div>
                                        </div>

                                        {lecture.videoUrl ? (
                                          <a href={lecture.videoUrl}>Watch</a>
                                        ) : (
                                          <span className="no-watch">Watch unavailable</span>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="empty-text">No Lectures Yet</p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()
                ) : (
                  <p className="empty-text">
                    {isSubscribed
                      ? "No lectures yet"
                      : "Enroll to unlock lectures"}
                  </p>
                )}


              </div>

            </div>

            {/* RIGHT */}
            <div className="right-content">

              {/* FEATURES */}
              <div className="glass-card sticky-card">
                 <img
                          className="preview-image"
                          src={`${server}/${singleCourse.Image?.replace(
                            /\\/g,
                            "/"
                          )}`}
                          alt={singleCourse.title}
                        />

                <h2>Course Features</h2>

                <div className="feature-item">
                  <FaVideo />
                  <span>HD Quality Videos</span>
                </div>

                <div className="feature-item">
                  <FaInfinity />
                  <span>Lifetime Access</span>
                </div>

                <div className="feature-item">
                  <FaMobileAlt />
                  <span>Mobile & Desktop Access</span>
                </div>

                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Certificate Included</span>
                </div>

                {!isSubscribed && isAuth && (
                  <button
                    className="enroll-btn full-btn"
                    onClick={handleCheckout}
                  >
                    Click here and Buy This Course
                  </button>
                )}

                {isSubscribed && (
                  <div className="subscribed-box">
                    ✓ Already Enrolled
                  </div>
                )}

              </div>

              {/* INSTRUCTOR */}
              <div className="glass-card instructor-card">

                <h2>Instructor</h2>

                <div className="instructor-box">

                  <div className="instructor-avatar">
                    {singleCourse.createdBy?.charAt(0)}
                  </div>

                  <div>
                    <h3>{singleCourse.createdBy}</h3>
                    <p>Professional Developer</p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      )}
    </>
  );
};

export default CourseDescription;