import React, { useEffect, useMemo, useState } from 'react'
import "./AdminCourses.css";
import Layout from '../utils/Layout';
import { useLocation, useNavigate } from 'react-router-dom';
import { CourseData } from '../../context/Coursecontext';
import CourseCard from '../../components/coursecard/CourseCard';
import api from '../../utils/axios.js';


const categories = [
    "Wev Development",
    "App Development",
    "Game Development",
    "Data Science",
    "Artificial Intellligence",
];

const AdminCourses = ({ user }) => {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (user && user.role !== "admin") {
            navigate('/', { replace: true });
        }
    }, [user, navigate]);



    const query = useMemo(() => new URLSearchParams(location.search), [location.search]);
    const addRequested = query.get('add') === '1';

    const [showForm, setShowForm] = useState(addRequested);

    useEffect(() => {
        setShowForm(addRequested);
    }, [addRequested]);



    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [createdBy, setCreatedBy] = useState("");
    const [duration, setDuration] = useState("");
    const [modulesCount, setModulesCount] = useState("");
    const [image, setImage] = useState("");

    const [imagePrev, setImagePrev] = useState("");
    const [btnLoading, setBtnLoading] = useState(false);


    const changeImageHandler = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onloadend = () => {
            setImagePrev(reader.result);
            setImage(file);
        };
    };

    const { courses, addCourse } = CourseData();





    const closeForm = () => {
        setShowForm(false);
        navigate('/admin/course', { replace: true });
    };



    const resetFormFields = () => {
        setTitle("");
        setDescription("");
        setCategory("");
        setPrice("");
        setCreatedBy("");
        setDuration("");
        setModulesCount("");
        setImage("");

        setImagePrev("");
    };






    const submitHandler = async (e) => {
        e.preventDefault();
        setBtnLoading(true);

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("category", category);
        formData.append("price", price);
        formData.append("createdBy", createdBy);
        formData.append("duration", duration);
        formData.append("modulesCount", modulesCount);


        // Existing backend expects a single file field named `file`.
        // For Add Course we only upload the course image (optional).
        if (image) {
            formData.append("file", image);
        }


        try {
            await addCourse(formData);

            setBtnLoading(false);
            resetFormFields();
            closeForm();
        } catch (err) {
            setBtnLoading(false);
            console.error(err);
            alert(err?.response?.data?.message || "Failed to submit");
        }
    };









    return (
        <Layout>
            {/* Mode 1: Fullscreen form overlay */}
            {showForm ? (
                <div className="admin-courses admin-courses--formOverlay">
                    <div className="admin-courses__overlayPanel">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                            <h2 style={{ marginBottom: 0 }}>Add Courses</h2>


                            <button type="button" className="common-btn" onClick={closeForm} style={{ padding: '10px 12px' }}>
                                Close
                            </button>
                        </div>

                        <form onSubmit={submitHandler}>
                            <label htmlFor="text">Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />

                            <label htmlFor="text">Description</label>
                            <input
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />

                            <label htmlFor="text">Price</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                            />


                            <label htmlFor="text">createdBy</label>
                            <input
                                type="text"
                                value={createdBy}
                                onChange={(e) => setCreatedBy(e.target.value)}
                                required
                            />

                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option value={""}>Select Category</option>
                                {categories.map((e) => (
                                    <option value={e} key={e}>
                                        {e}
                                    </option>
                                ))}
                            </select>

                            <label htmlFor="text">Duration</label>
                            <input
                                type="number"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                required
                            />

                            <label htmlFor="text">Add Modules (1-1) <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="number"
                                min={1}
                                max={1}
                                value={modulesCount}
                                onChange={(e) => setModulesCount(e.target.value)}
                                required
                            />

                            <label style={{ marginTop: 10, display: 'block' }}>Course Image (optional)</label>

                            <input type="file" name="file" onChange={changeImageHandler} accept="image/*" />


                            {imagePrev && <img src={`${imagePrev}`} alt='' width={300} />}




                            <button type='submit' disabled={btnLoading} className='common-btn'>

                                {btnLoading ? "Please wait..." : "Add"}
                            </button>


                        </form>
                    </div>
                </div>
            ) : (
                /* Mode 2: Fullscreen courses cards view */
                <div className="admin-courses admin-courses--cards">
                    <div className="left">
                        <h1>All Courses</h1>
                        <div className="dashboard-content">
                            {Array.isArray(courses) && courses.length > 0 ? (
                                courses.map((e) => {
                                    if (!e) return null;
                                    return <CourseCard key={e._id || e.id} course={e} />;
                                })
                            ) : (
                                <p>No Courses Yet</p>
                            )}

                        </div>
                    </div>
                </div>
            )}
        </Layout>
    );
}

export default AdminCourses
