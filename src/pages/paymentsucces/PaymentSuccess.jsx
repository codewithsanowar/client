import React, { useEffect } from 'react'
import "./PaymentSuccess.css";
import { useParams, Link } from 'react-router-dom';
import { UserData } from '../../context/Usercontext';

const PaymentSuccess = ({ user }) => {
    const params = useParams();
    const { fetchUser } = UserData();

    useEffect(() => {
        // After payment verification, refresh user so PremiumUser page reflects updated subscription.
        fetchUser();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="payment-success-page">
            {user && <div className="success-message">
                <h2>Payment successfull</h2>
                <p>Your course subscription has been activated</p>
                <p>Refrence on - {params.id}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <Link to={`/${user._id}/dashboard`} className="common-btn">Go to Dashboard</Link>
                </div>
            </div>}
        
        </div>
    )
}

export default PaymentSuccess

