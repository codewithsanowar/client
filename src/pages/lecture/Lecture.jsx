import React, { useEffect, useState } from 'react';
import './Lecture.css';
import { useParams } from 'react-router-dom';
import { server } from '../../config';
import api from '../../utils/axios';
import Loading from '../../components/loding/Loading';
import toast from 'react-hot-toast';

import { FaPlay, FaCheck, FaPlus, FaTrash } from 'react-icons/fa';
import { UserData } from '../../context/Usercontext';

const Lecture = () => {
  const { id } = useParams();
  const { user } = UserData();

  const [lectures, setLectures] = useState([]);
  const [lecture, setLecture] = useState(null);

  const [loading, setLoading] = useState(true);
  const [lecLoading, setLecLoading] = useState(false);

  const [completed, setCompleted] = useState({});

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    video: null,
  });

  // ---------------- STORAGE ----------------
  const getProgress = () =>
    JSON.parse(localStorage.getItem(`progress_${id}`)) || {};

  const saveProgress = (data) =>
    localStorage.setItem(`progress_${id}`, JSON.stringify(data));

  // ---------------- FETCH LECTURES ----------------
  const fetchLectures = async () => {
    try {
      const { data } = await api.get(`/api/lectures/${id}`);

      const lectureData = data?.lectures || [];

      setLectures(lectureData);

      return lectureData;
    } catch (error) {
      console.log(error);
      toast.error('Failed to load lectures');
      return [];
    }
  };

  // ---------------- FETCH SINGLE LECTURE ----------------
  const fetchLecture = async (lid) => {
    setLecLoading(true);

    try {
      const { data } = await api.get(`/api/lecture/${lid}`);

      setLecture(data?.lecture);

      markCompleted(lid);
    } catch (error) {
      console.log(error);
      toast.error('Failed to load lecture');
    } finally {
      setLecLoading(false);
    }
  };

  // ---------------- INIT ----------------
  useEffect(() => {
    (async () => {
      setLoading(true);

      const list = await fetchLectures();

      setCompleted(getProgress());

      if (list.length > 0) {
        fetchLecture(list[0]._id);
      }

      setLoading(false);
    })();
  }, [id]);

  // ---------------- COMPLETE ----------------
  const markCompleted = (lectureId) => {
    const updated = {
      ...completed,
      [lectureId]: true,
    };

    setCompleted(updated);

    saveProgress(updated);
  };

  // ---------------- NEXT VIDEO ----------------
  const handleEnded = () => {
    const index = lectures.findIndex(
      (l) => l._id === lecture?._id
    );

    const next = lectures[index + 1];

    if (next) {
      fetchLecture(next._id);
    }
  };

  // ---------------- ADD LECTURE ----------------
  const handleAddLecture = async (e) => {
    e.preventDefault();

    if (!form.video) {
      toast.error('Please select video');
      return;
    }

    try {
      const formData = new FormData();

      formData.append('title', form.title);
      formData.append('description', form.description);

      // IMPORTANT
      formData.append('file', form.video);

      console.log('Uploading Lecture...');

      // YOUR OLD WORKING API
      const { data } = await api.post(
        `/api/course/${id}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log(data);

      toast.success('Lecture added successfully');

      setShowForm(false);

      setForm({
        title: '',
        description: '',
        video: null,
      });

      // REFRESH LECTURES
      const list = await fetchLectures();

      setLectures(list);

      // AUTO OPEN NEW LECTURE
      if (list.length > 0) {
        fetchLecture(list[list.length - 1]._id);
      }

    } catch (error) {
      console.log('UPLOAD ERROR:', error?.response?.data || error);

      toast.error(
        error?.response?.data?.message ||
        'Failed to add lecture'
      );
    }
  };

  // ---------------- DELETE ----------------
  const handleDeleteLecture = async (lectureId) => {
    if (!window.confirm('Delete this lecture?')) return;

    try {
      await api.delete(`/api/lecture/${lectureId}`);

      toast.success('Lecture deleted');

      const list = await fetchLectures();

      setLectures(list);

      if (lecture?._id === lectureId) {
        if (list.length > 0) {
          fetchLecture(list[0]._id);
        } else {
          setLecture(null);
        }
      }

    } catch (error) {
      console.log(error);
      toast.error('Delete failed');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="lecture-page">

      {/* LEFT VIDEO */}
      <div className="left">

        {lecLoading ? (
          <Loading />
        ) : lecture ? (
          <>
            <video
              src={`${server}/${lecture.video}`}
              controls
              autoPlay
              width="100%"
              onEnded={handleEnded}
            />

            <h1>{lecture.title}</h1>

            <p>{lecture.description}</p>
          </>
        ) : (
          <div className="empty">
            No Lecture Found
          </div>
        )}

      </div>

      {/* RIGHT SIDEBAR */}
      <div className="right">

        {user?.role === 'admin' && (
          <button
            className="common-btn"
            onClick={() => setShowForm(true)}
          >
            <FaPlus />
            Add Lecture
          </button>
        )}

        <div className="lecture-list">

          {lectures.length > 0 ? (
            lectures.map((l, i) => (
              <div
                key={l._id}
                className={`lecture-item ${
                  lecture?._id === l._id ? 'active' : ''
                }`}
              >

                <div
                  className="lecture-left"
                  onClick={() => fetchLecture(l._id)}
                >
                  <FaPlay />

                  <span>
                    {i + 1}. {l.title}
                  </span>
                </div>

                <div className="lecture-actions">

                  {completed[l._id] && (
                    <FaCheck className="done-icon" />
                  )}

                  {user?.role === 'admin' && (
                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDeleteLecture(l._id)
                      }
                    >
                      <FaTrash />
                    </button>
                  )}

                </div>

              </div>
            ))
          ) : (
            <p>No lectures available</p>
          )}

        </div>

      </div>

      {/* ADD LECTURE MODAL */}
      {showForm && (
        <div className="modal-overlay">

          <div className="modal">

            <h2>Add Lecture</h2>

            <form onSubmit={handleAddLecture}>

              <input
                type="text"
                placeholder="Lecture Title"
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                  })
                }
                required
              />

              <textarea
                placeholder="Lecture Description"
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
                required
              />

              <input
                type="file"
                accept="video/*"
                onChange={(e) =>
                  setForm({
                    ...form,
                    video: e.target.files[0],
                  })
                }
                required
              />

              <div className="modal-buttons">

                <button type="submit">
                  Upload
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
};

export default Lecture;