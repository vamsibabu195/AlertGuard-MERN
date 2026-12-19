
import { useState, useEffect } from 'react'
import './Incidents.css'

const API = 'http://localhost:5001/api'

function Incidents() {
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedIncident, setSelectedIncident] = useState(null)
  const [actionLoading, setActionLoading] = useState('')

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token')}`
  })

  // FETCH ALL INCIDENTS
  const fetchIncidents = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API}/incidents`, {
        headers: getHeaders()
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch incidents')
      }

      setIncidents(result.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchIncidents()
  }, [])

  // VIEW DETAILS
  const viewDetails = async (id) => {
    try {
      setActionLoading(id)

      const response = await fetch(`${API}/incidents/${id}`, {
        headers: getHeaders()
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load details')
      }

      setSelectedIncident(result.data)
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading('')
    }
  }

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      setActionLoading(id)

      const response = await fetch(`${API}/incidents/${id}/status`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ status })
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Status update failed')
      }

      await fetchIncidents()

      if (selectedIncident?._id === id) {
        setSelectedIncident(result.data)
      }

      alert(result.message || 'Incident status updated successfully')
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading('')
    }
  }

  // RESOLVE INCIDENT
  const resolveIncident = async (id) => {
    if (!window.confirm('Are you sure you want to resolve this incident?')) {
      return
    }

    try {
      setActionLoading(id)

      const response = await fetch(`${API}/incidents/${id}/resolve`, {
        method: 'PATCH',
        headers: getHeaders()
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to resolve incident')
      }

      await fetchIncidents()

      if (selectedIncident?._id === id) {
        setSelectedIncident(result.data)
      }

      alert(result.message || 'Incident resolved successfully')
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading('')
    }
  }

  // DELETE INCIDENT
  const deleteIncident = async (id) => {
    if (!window.confirm('Are you sure you want to delete this incident?')) {
      return
    }

    try {
      setActionLoading(id)

      const response = await fetch(`${API}/incidents/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete incident')
      }

      setSelectedIncident(null)
      await fetchIncidents()

      alert(result.message || 'Incident deleted successfully')
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading('')
    }
  }

  // STATISTICS
  const openCount = incidents.filter(
    item => item.status === 'OPEN'
  ).length

  const progressCount = incidents.filter(
    item => item.status === 'IN_PROGRESS'
  ).length

  const resolvedCount = incidents.filter(
    item => item.status === 'RESOLVED'
  ).length

  // UPDATE STATUS BUTTON
  const handleStatusUpdate = (incident) => {
    const newStatus =
      incident.status === 'OPEN'
        ? 'IN_PROGRESS'
        : 'OPEN'

    updateStatus(incident._id, newStatus)
  }

  return (
    <div className="incidents-page">

      {/* HEADING */}
      <div className="incidents-heading">
        <div>
          <h2>Incidents Management</h2>
          <p>Monitor, track and manage system incidents.</p>
        </div>

        <button
          className="refresh-button"
          onClick={fetchIncidents}
          disabled={loading || !!actionLoading}
        >
          {loading ? 'Refreshing...' : '↻ Refresh'}
        </button>
      </div>

      {/* STATISTICS */}
      <div className="incident-stats">

        <div className="incident-stat-card">
          <span>Total Incidents</span>
          <h2>{incidents.length}</h2>
        </div>

        <div className="incident-stat-card">
          <span>Open</span>
          <h2>{openCount}</h2>
        </div>

        <div className="incident-stat-card">
          <span>In Progress</span>
          <h2>{progressCount}</h2>
        </div>

        <div className="incident-stat-card">
          <span>Resolved</span>
          <h2>{resolvedCount}</h2>
        </div>

      </div>

      {/* INCIDENT TABLE */}
      <section className="dashboard-panel incidents-table-panel">

        <div className="panel-heading">
          <div>
            <h3>All Incidents</h3>
            <p>Complete list of recorded incidents</p>
          </div>
        </div>

        {loading ? (
          <p className="incident-message">Loading incidents...</p>
        ) : error ? (
          <p className="incident-error">{error}</p>
        ) : incidents.length === 0 ? (
          <p className="incident-message">No incidents found.</p>
        ) : (

          <div className="incidents-table-wrapper">

            <table className="incidents-table">

              <thead>
                <tr>
                  <th>Title</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Alerts</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {incidents.map(incident => (

                  <tr key={incident._id}>

                    <td>{incident.title}</td>

                    <td>
                      <span className={`incident-badge ${incident.severity?.toLowerCase()}`}>
                        {incident.severity}
                      </span>
                    </td>

                    <td>
                      <span className={`incident-badge ${incident.status?.toLowerCase()}`}>
                        {incident.status?.replace('_', ' ')}
                      </span>
                    </td>

                    <td>{incident.alerts?.length || 0}</td>

                    <td>
                      {incident.createdAt
                        ? new Date(incident.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </td>

                    <td>
                      <div className="incident-actions">

                        {/* VIEW */}
                        <button
                          className="view-incident-button"
                          disabled={!!actionLoading}
                          onClick={() => viewDetails(incident._id)}
                        >
                          View
                        </button>

                        {/* UPDATE STATUS */}
                        <button
                          className="update-incident-button"
                          disabled={
                            !!actionLoading ||
                            incident.status === 'RESOLVED'
                          }
                          onClick={() => handleStatusUpdate(incident)}
                        >
                          Update Status
                        </button>

                        {/* RESOLVE */}
                        {incident.status !== 'RESOLVED' && (
                          <button
                            className="resolve-incident-button"
                            disabled={!!actionLoading}
                            onClick={() => resolveIncident(incident._id)}
                          >
                            Resolve
                          </button>
                        )}

                        {/* DELETE */}
                        <button
                          className="delete-incident-button"
                          disabled={!!actionLoading}
                          onClick={() => deleteIncident(incident._id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {/* INCIDENT DETAILS MODAL */}
      {selectedIncident && (

        <div
          className="incident-modal-overlay"
          onClick={() => setSelectedIncident(null)}
        >

          <div
            className="incident-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="incident-modal-header">

              <div>
                <h2>Incident Details</h2>
                <p>Complete incident information</p>
              </div>

              <button
                className="close-incident-modal"
                onClick={() => setSelectedIncident(null)}
              >
                ×
              </button>

            </div>

            <div className="incident-details-content">

              <h3>{selectedIncident.title}</h3>

              <div className="incident-detail-grid">

                <div>
                  <span>Severity</span>
                  <strong>{selectedIncident.severity}</strong>
                </div>

                <div>
                  <span>Status</span>
                  <strong>{selectedIncident.status?.replace('_', ' ')}</strong>
                </div>

                <div>
                  <span>Incident ID</span>
                  <strong>{selectedIncident._id}</strong>
                </div>

                <div>
                  <span>Created At</span>
                  <strong>
                    {selectedIncident.createdAt
                      ? new Date(selectedIncident.createdAt).toLocaleString()
                      : 'N/A'}
                  </strong>
                </div>

                <div>
                  <span>Last Updated</span>
                  <strong>
                    {selectedIncident.updatedAt
                      ? new Date(selectedIncident.updatedAt).toLocaleString()
                      : 'N/A'}
                  </strong>
                </div>

              </div>

              {/* DESCRIPTION */}
              <div className="incident-description">
                <h4>Description</h4>
                <p>
                  {selectedIncident.description || 'No description available.'}
                </p>
              </div>

              {/* ASSOCIATED ALERTS */}
              <div className="incident-associated-alerts">

                <h4>
                  Associated Alerts ({selectedIncident.alerts?.length || 0})
                </h4>

                {selectedIncident.alerts?.length ? (

                  selectedIncident.alerts.map((alert, index) => (

                    <div
                      className="associated-alert-card"
                      key={alert._id || index}
                    >

                      <strong>
                        {alert.service || alert.title || 'Alert'}
                      </strong>

                      <p>{alert.error || alert.message || 'No message'}</p>

                      <span>
                        Severity: {alert.severity || 'N/A'}
                      </span>

                      <span>
                        {' '}| Environment: {alert.environment || 'N/A'}
                      </span>

                    </div>

                  ))

                ) : (

                  <p>No associated alerts found.</p>

                )}

              </div>

              {/* MODAL ACTIONS */}
              <div className="modal-actions">

                {selectedIncident.status !== 'RESOLVED' && (
                  <>
                    <button
                      className="update-incident-button"
                      disabled={!!actionLoading}
                      onClick={() => handleStatusUpdate(selectedIncident)}
                    >
                      Update Status
                    </button>

                    <button
                      className="resolve-incident-button"
                      disabled={!!actionLoading}
                      onClick={() => resolveIncident(selectedIncident._id)}
                    >
                      Resolve Incident
                    </button>
                  </>
                )}

                <button
                  className="delete-incident-button"
                  disabled={!!actionLoading}
                  onClick={() => deleteIncident(selectedIncident._id)}
                >
                  Delete Incident
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default Incidents
