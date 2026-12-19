
import { useEffect, useState, useCallback } from "react";
import "./Alerts.css";

const API = "http://localhost:5001/api";

function Alerts() {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [severity, setSeverity] = useState("");
    const [environment, setEnvironment] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalAlerts, setTotalAlerts] = useState(0);
    const [deletingId, setDeletingId] = useState(null);

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const token = localStorage.getItem("token");

    const canDelete = ["Admin", "Developer"].includes(user.role);

    const fetchAlerts = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = new URLSearchParams({
                page: String(page),
                limit: "10",
                sort: "desc"
            });

            if (severity) params.append("severity", severity);
            if (environment) params.append("environment", environment);

            const response = await fetch(
                `${API}/alerts?${params.toString()}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.reload();
                return;
            }

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch alerts");
            }

            setAlerts(result.data || []);
            setTotalAlerts(result.totalAlerts || 0);
            setTotalPages(Math.max(1, result.totalPages || 1));

        } catch (err) {
            setError(err.message || "Unable to connect to server");
        } finally {
            setLoading(false);
        }
    }, [page, severity, environment, token]);

    useEffect(() => {
        fetchAlerts();
    }, [fetchAlerts]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this alert?")) {
            return;
        }

        try {
            setDeletingId(id);

            const response = await fetch(`${API}/alerts/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const result = await response.json();

            if (response.status === 401 || response.status === 403) {
                throw new Error(result.message || "You are not authorized to delete alerts");
            }

            if (!response.ok) {
                throw new Error(result.message || "Failed to delete alert");
            }

            if (alerts.length === 1 && page > 1) {
                setPage((current) => current - 1);
            } else {
                await fetchAlerts();
            }

        } catch (err) {
            alert(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) return "—";
        return new Date(date).toLocaleString();
    };

    const severityClass = (value) =>
        `alert-severity ${String(value || "").toLowerCase()}`;

    return (
        <section className="alerts-page">

            <div className="alerts-heading">
                <div>
                    <h2>Alerts Management</h2>
                    <p>Monitor and manage your application alerts.</p>
                </div>

                <button
                    onClick={fetchAlerts}
                    className="refresh-button"
                    disabled={loading}
                >
                    {loading ? "Refreshing..." : "↻ Refresh"}
                </button>
            </div>

            <div className="alerts-summary">
                <div className="alert-summary-card">
                    <span>Total Alerts</span>
                    <strong>{totalAlerts}</strong>
                </div>
            </div>

            <div className="alerts-filters">
                <select
                    value={severity}
                    onChange={(e) => {
                        setSeverity(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="">All Severities</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>

                <select
                    value={environment}
                    onChange={(e) => {
                        setEnvironment(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="">All Environments</option>
                    <option value="Development">Development</option>
                    <option value="Testing">Testing</option>
                    <option value="Production">Production</option>
                </select>
            </div>

            {loading ? (
                <p className="alerts-message">Loading alerts...</p>
            ) : error ? (
                <div className="alerts-error">
                    {error}
                    <button onClick={fetchAlerts}>Retry</button>
                </div>
            ) : alerts.length === 0 ? (
                <p className="alerts-message">No alerts found.</p>
            ) : (
                <>
                    <div className="alerts-table-wrapper">
                        <table className="alerts-table">
                            <thead>
                                <tr>
                                    <th>Service</th>
                                    <th>Error</th>
                                    <th>Severity</th>
                                    <th>Environment</th>
                                    <th>Occurrences</th>
                                    <th>First Seen</th>
                                    <th>Last Seen</th>
                                    {canDelete && <th>Action</th>}
                                </tr>
                            </thead>

                            <tbody>
                                {alerts.map((alert) => (
                                    <tr key={alert._id}>
                                        <td>{alert.service}</td>
                                        <td className="alert-error-text">
                                            {alert.error}
                                        </td>
                                        <td>
                                            <span className={severityClass(alert.severity)}>
                                                {alert.severity}
                                            </span>
                                        </td>
                                        <td>{alert.environment}</td>
                                        <td>{alert.occurrenceCount}</td>
                                        <td>{formatDate(alert.firstSeen)}</td>
                                        <td>{formatDate(alert.lastSeen)}</td>

                                        {canDelete && (
                                            <td>
                                                <button
                                                    className="delete-alert-button"
                                                    disabled={deletingId === alert._id}
                                                    onClick={() => handleDelete(alert._id)}
                                                >
                                                    {deletingId === alert._id
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="alerts-pagination">
                        <button
                            disabled={page <= 1}
                            onClick={() => setPage((current) => current - 1)}
                        >
                            Previous
                        </button>

                        <span>
                            Page {page} of {totalPages}
                        </span>

                        <button
                            disabled={page >= totalPages}
                            onClick={() => setPage((current) => current + 1)}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}

export default Alerts;
