import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/axios';

const PremiumUser = ({ user }) => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);


  const subscriptionIds = useMemo(() => {
    return Array.isArray(user?.subscription) ? user.subscription : [];
  }, [user]);

  // Some flows may not update `user.subscription` immediately.
  // We'll fetch courses and treat it as premium if either subscription exists or fetched courses exist.
  const hasPremiumFromSubscription = subscriptionIds.length > 0;


  useEffect(() => {
    if (!user) return;
    // If subscription isn't available yet, we can still try fetching.
    if (subscriptionIds.length === 0) {
      setCourses([]);
      return;
    }

    (async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/api/mycourses');
        setCourses(data?.courses || []);
      } catch (e) {
        setCourses([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [user, subscriptionIds]);


  if (!user) return navigate('/login');
  if (user.role === 'admin') return navigate('/admin/dashboard');

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <h2 style={{ marginBottom: 8 }}>Premium User</h2>
      <p style={{ marginTop: 0, opacity: 0.85 }}>
        {hasPremiumFromSubscription || courses.length > 0 ? 'Your paid access is active.' : 'Buy a course to activate premium access.'}
      </p>

      {hasPremiumFromSubscription || courses.length > 0 ? (

        <div
          style={{
            border: '1px solid rgba(0,0,0,0.1)',
            borderRadius: 12,
            padding: 16,
            background: '#fff',
          }}
        >
          <h3 style={{ marginTop: 0 }}>Enrolled (Premium) Courses</h3>

          {loading ? (
            <p style={{ opacity: 0.7 }}>Loading your courses...</p>
          ) : (
            <div>
              {courses.length === 0 ? (
                <p style={{ opacity: 0.7 }}>No enrolled course found.</p>
              ) : (
                <ul style={{ paddingLeft: 18 }}>
                  {courses.map((c) => (
                    <li key={c._id} style={{ marginBottom: 10 }}>
                      <div style={{ fontWeight: 600 }}>{c.title}</div>
                      <div style={{ opacity: 0.75, fontSize: 14 }}>{c.category || ''}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      ) : null}

      <div style={{ marginTop: 16 }}>
        <button className="common-btn" onClick={() => navigate('/courses')}>
          Go to Courses
        </button>
      </div>
    </div>
  );
};

export default PremiumUser;


