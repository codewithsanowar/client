import React, { useEffect, useState } from 'react'
import './Contactinformation.css'
import axios from 'axios'
import { server } from '../../config'

import {
  FaTachometerAlt,
  FaEnvelope,
  FaBell,
  FaEye,
  FaTrash,
} from 'react-icons/fa'

import Layout from '../utils/Layout.jsx'

const Contactinformation = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(false)

  const [showMessageModal, setShowMessageModal] = useState(false)
  const [selectedMessage, setSelectedMessage] = useState(null)

  const closeModal = () => {
    setShowMessageModal(false)
    setSelectedMessage(null)
  }


  const fetchContacts = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem('token')

      const { data } = await axios.get(`${server}/api/admin/contacts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setContacts(data.contacts || [])
    } catch (err) {
      console.error(err)
      alert(err?.response?.data?.message || 'Failed to load messages')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContacts()
    // eslint-disable-next-line
  }, [])

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token')

      await axios.delete(`${server}/api/admin/contact/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setContacts((prev) => prev.filter((c) => c._id !== id))
    } catch (err) {
      console.error(err)
      alert(err?.response?.data?.message || 'Failed to delete message')
    }
  }

  const count = contacts.length

  return (
    <Layout>
      <div className="contact-admin-page">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="topbar-left">
            <FaTachometerAlt className="dashboard-icon" />

            <div>
              <h2>Contact Dashboard</h2>
              <p>Manage all contact form messages</p>
            </div>
          </div>

          <div className="profile-icon">
            <FaBell />
          </div>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <div className="stat-card">
            <div>
              <h4>Total Messages</h4>
              <h2>{count}</h2>
            </div>

            <div className="circle-icon">
              <FaEnvelope />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <h4>Unread Messages</h4>
              <h2>{count}</h2>
            </div>

            <div className="circle-icon">
              <FaEnvelope />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <h4>Today's Messages</h4>
              <h2>{count}</h2>
            </div>

            <div className="circle-icon">
              <FaEnvelope />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <h4>Average Messages</h4>
              <h2>0.00</h2>
            </div>

            <div className="circle-icon">
              <FaEnvelope />
            </div>
          </div>
        </div>

        {/* MODAL */}
        {showMessageModal && selectedMessage && (
          <div
            className="message-modal-overlay"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
          >
            <div className="message-modal" onClick={(e) => e.stopPropagation()}>
              <div className="message-modal-header">
                <h3>Message Details</h3>
                <button className="message-modal-close" onClick={closeModal}>
                  ✕
                </button>
              </div>

              <div className="message-modal-body">
                <p>
                  <strong>From:</strong> {selectedMessage.email || selectedMessage.name}
                </p>
                <p>
                  <strong>Subject:</strong> {selectedMessage.subject || 'N/A'}
                </p>
                <p>
                  <strong>Date:</strong>{' '}
                  {selectedMessage.createdAt
                    ? new Date(selectedMessage.createdAt).toLocaleString()
                    : 'N/A'}
                </p>

                <div className="message-modal-text">
                  {selectedMessage.message}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TABLE */}
        <div className="message-section">
          <div className="section-title">
            <FaEnvelope />

            <div>
              <h3>Contact Messages</h3>

              <p>
                {loading
                  ? 'Loading messages...'
                  : 'Messages submitted from contact form'}
              </p>
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>From</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {contacts.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      style={{
                        textAlign: 'center',
                        padding: '30px',
                      }}
                    >
                      No Messages Found
                    </td>
                  </tr>
                ) : (
                  contacts.map((c) => (
                    <tr key={c._id}>
                      <td>{c.email || c.name}</td>

                      <td>{c.subject || 'N/A'}</td>

                      <td>
                        {(c.message || '').slice(0, 80)}
                        {(c.message || '').length > 80 ? '...' : ''}
                      </td>

                      <td>
                        <span className="status unread">Unread</span>
                      </td>

                      <td>
                        {c.createdAt
                          ? new Date(c.createdAt).toLocaleString()
                          : 'N/A'}
                      </td>

                      <td className="actions">
                        <FaEye
                          className="view"
                          onClick={() => {
                            // open popup by setting selected message
                            setSelectedMessage(c);
                            setShowMessageModal(true);
                          }}
                        />

                        <FaTrash
                          className="delete"
                          onClick={() => handleDelete(c._id)}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Contactinformation

