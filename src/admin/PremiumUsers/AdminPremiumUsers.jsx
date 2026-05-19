import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Layout from '../utils/Layout.jsx';
import { server } from '../../config.js';
import './AdminPremiumUsers.css';
import placeholderUser from '../../assets/placeholder-user.svg';

const AdminPremiumUsers = ({ user }) => {
  const navigate = useNavigate();
  const isAdminUser = user?.role === 'admin';

  const [loading, setLoading] = useState(false);
  const [premiumUsers, setPremiumUsers] = useState([]);

  const requestHeaders = useMemo(
    () => ({
      token: localStorage.getItem('token'),
    }),
    []
  );

  useEffect(() => {
    if (user && !isAdminUser) navigate('/', { replace: true });
  }, [user, isAdminUser, navigate]);

  const fetchPremiumUsers = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${server}/api/premium-users`, {
        headers: requestHeaders,
      });
      setPremiumUsers(data?.premiumUsers || []);
    } catch (error) {
      console.log(error);
      setPremiumUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPremiumUsers();

    // Auto-refresh so the page updates after new purchases.
    const interval = setInterval(() => {
      fetchPremiumUsers();
    }, 8000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <Layout>
        <div className="admin-premium">
          <div className="admin-premium__header">
            <h2>Premium Users</h2>
            <p>Users who have successfully purchased one or more courses.</p>
          </div>

          {loading ? (
            <p className="admin-premium__status">Loading...</p>
          ) : premiumUsers && premiumUsers.length > 0 ? (
            <div className="admin-premium__grid">
              {premiumUsers.map((pu) => {
                const avatar = pu.user?.avatar;
                const fullName = pu.user?.name || 'Unknown User';
                const email = pu.user?.email || '';
                const purchased = pu.purchasedCourses || [];

                return (
                  <div key={pu.user._id} className="admin-premium__card">
                    <div className="admin-premium__cardTop">
                      <div className="admin-premium__avatarWrap">
                        <img
                          className="admin-premium__avatar"
                          src={avatar || placeholderUser}
                          alt={fullName}
                        />
                      </div>

                      <div className="admin-premium__meta">
                        <div className="admin-premium__nameRow">
                          <h4 className="admin-premium__name">{fullName}</h4>
                          <span className="premium-badge">Premium</span>
                        </div>
                        <p className="admin-premium__email">{email}</p>
                      </div>
                    </div>

                    <div className="admin-premium__courses">
                      <div className="admin-premium__sectionTitle">Purchased</div>

                      <div className="admin-premium__courseList">
                        {purchased.slice(0, 3).map((c, idx) => (
                          <div key={`${c.courseName}-${idx}`} className="admin-premium__courseRow">
                            <span className="admin-premium__dot" />
                            <div className="admin-premium__courseText">
                              <div className="admin-premium__courseName">{c.courseName}</div>
                              <div className="admin-premium__courseDate">
                                {c.purchaseDate ? new Date(c.purchaseDate).toLocaleDateString() : ''}
                              </div>
                            </div>
                          </div>
                        ))}

                        {purchased.length > 3 ? (
                          <div className="admin-premium__more">+{purchased.length - 3} more</div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="admin-premium__empty">No Premium Users Found</p>
          )}
        </div>
      </Layout>
    </div>
  );
};

export default AdminPremiumUsers;


