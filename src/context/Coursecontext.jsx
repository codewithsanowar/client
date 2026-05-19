import { server } from '../config';
import api from '../utils/axios';
import { createContext, useContext, useEffect, useState, useCallback } from "react";
const Coursecontext = createContext();


export const CoursecontextProvider = ({children}) => {
    const [courses, setCourses] = useState([]);
    const [singleCourse, setSingleCourse] = useState(null);
    const [lectures, setLectures] = useState([]);
    const [courseLoading, setCourseLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lecturesError, setLecturesError] = useState(null);
    const [mycourse, setMycourse] = useState([]);

    const fetchCourses = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
const {data} = await api.get('/api/course/all');
            setCourses(data.courses || []);
        } catch (error) {
            console.error('Failed to fetch courses:', error);
            setError('Failed to load courses');
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchSingleCourse = useCallback(async (id) => {
        try {
            setCourseLoading(true);
            setError(null);
            const {data} = await api.get(`/api/course/${id}`);
            setSingleCourse(data.course);
        } catch (error) {
            console.error('Failed to fetch course:', error);
            setError('Failed to load course');
        } finally {
            setCourseLoading(false);
        }
    }, []);

    const fetchCourseLectures = useCallback(async (courseId) => {
        try {
            setLecturesError(null);
            const {data} = await api.get(`/api/lectures/${courseId}`);
            setLectures(data.lectures || []);
        } catch (error) {
            console.error('Failed to fetch lectures:', error);
            if (error.response?.status === 400 && error.response?.data?.message?.includes('not subscribed')) {
                setLectures([]);
            } else {
                setLecturesError('Failed to load lectures');
            }
        }
    }, []);


    const fetchMyCourse = useCallback(async () => {
        try {
            const {data} = await api.get('/api/mycourses');
            setMycourse(data.courses || []);
        } catch (error) {
            console.error('Failed to fetch my courses:', error);
            setMycourse([]);
        }
    }, []);

    const addCourse = useCallback(async (formData) => {
        try {
            const {data} = await api.post('/api/course/new', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            await fetchCourses();
            return { success: true, message: data.message };
        } catch (error) {
            console.error('Failed to add course:', error);
            const msg = error.response?.data?.message || 'Failed to add course';
            return { success: false, message: msg };
        }
    }, [fetchCourses]);

    useEffect(() => {
        fetchCourses();

        // fetchMyCourse is protected (401 if not authenticated). Avoid spamming 401 on load.
        const token = localStorage.getItem('token');
        if (token) {
            fetchMyCourse();
        }
    }, [fetchCourses, fetchMyCourse]);


    return <Coursecontext.Provider value={{ 
        courses, fetchCourses, loading, error,
        singleCourse, fetchSingleCourse, courseLoading,
        lectures, fetchCourseLectures, lecturesError, mycourse, fetchMyCourse, addCourse,
    }}>
        {children}
    </Coursecontext.Provider>;
};

export const CourseData = () => useContext(Coursecontext);
