
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'

import './Analytics.css'

function Analytics({ stats }) {
  if (!stats) {
    return (
      <div className="analytics-loading">
        <h3>Analytics data unavailable</h3>
        <p>Please refresh the dashboard to load statistics.</p>
      </div>
    )
  }

  const incidents = stats.incidents || {}

  const alertSeverity = stats.alertSeverityDistribution || []
  const incidentSeverity = stats.incidentSeverityDistribution || []

  const totalAlerts = stats.totalAlerts || 0
  const totalIncidents = stats.totalIncidents || 0

  const open = incidents.open || 0
  const inProgress = incidents.inProgress || 0
  const resolved = incidents.resolved || 0

  const resolutionRate = totalIncidents
    ? ((resolved / totalIncidents) * 100).toFixed(1)
    : 0

  const statusData = [
    { name: 'Open', value: open, fill: '#f97316' },
    { name: 'In Progress', value: inProgress, fill: '#3b82f6' },
    { name: 'Resolved', value: resolved, fill: '#22c55e' }
  ]

  const severityColors = {
    CRITICAL: '#ef4444',
    HIGH: '#f97316',
    MEDIUM: '#eab308',
    LOW: '#22c55e'
  }

  const getSeverityColor = (severity) => {
    return severityColors[severity?.toUpperCase()] || '#64748b'
  }

  const MetricCard = ({ title, value, description, color }) => (
    <div className="analytics-metric-card">
      <span className={`metric-indicator ${color}`}></span>
      <p>{title}</p>
      <h2>{value}</h2>
      <small>{description}</small>
    </div>
  )

  return (
    <div className="analytics-page">

      {/* PAGE INTRO */}
      <div className="analytics-intro">
        <div>
          <span>PERFORMANCE INSIGHTS</span>
          <h2>Analytics Overview</h2>
          <p>
            Understand your alert activity and incident performance
            through detailed statistics.
          </p>
        </div>

        <div className="analytics-date">
          LIVE DATABASE STATISTICS
        </div>
      </div>

      {/* METRIC CARDS */}
      <div className="analytics-metrics-grid">

        <MetricCard
          title="Total Alerts"
          value={totalAlerts}
          description="All recorded alerts"
          color="blue"
        />

        <MetricCard
          title="Total Incidents"
          value={totalIncidents}
          description="All recorded incidents"
          color="purple"
        />

        <MetricCard
          title="Open Incidents"
          value={open}
          description="Awaiting resolution"
          color="orange"
        />

        <MetricCard
          title="Resolution Rate"
          value={`${resolutionRate}%`}
          description={`${resolved} incidents resolved`}
          color="green"
        />

      </div>

      {/* SEVERITY CHARTS */}
      <div className="analytics-charts-grid">

        {/* ALERT SEVERITY */}
        <section className="analytics-panel">

          <div className="analytics-panel-heading">
            <div>
              <h3>Alert Severity Distribution</h3>
              <p>Breakdown of alerts by severity</p>
            </div>
          </div>

          {alertSeverity.length > 0 ? (
            <div className="analytics-chart">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={alertSeverity}
                    dataKey="count"
                    nameKey="severity"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={4}
                  >
                    {alertSeverity.map((item, index) => (
                      <Cell
                        key={`${item.severity}-${index}`}
                        fill={getSeverityColor(item.severity)}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      background: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}
                  />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="analytics-empty">
              No alert severity data available.
            </p>
          )}

        </section>

        {/* INCIDENT SEVERITY */}
        <section className="analytics-panel">

          <div className="analytics-panel-heading">
            <div>
              <h3>Incident Severity Distribution</h3>
              <p>Number of incidents by severity</p>
            </div>
          </div>

          {incidentSeverity.length > 0 ? (
            <div className="analytics-chart">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={incidentSeverity}
                  margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#263044"
                  />

                  <XAxis
                    dataKey="severity"
                    stroke="#94a3b8"
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis
                    stroke="#94a3b8"
                    allowDecimals={false}
                  />

                  <Tooltip
                    contentStyle={{
                      background: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}
                  />

                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {incidentSeverity.map((item, index) => (
                      <Cell
                        key={`${item.severity}-${index}`}
                        fill={getSeverityColor(item.severity)}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="analytics-empty">
              No incident severity data available.
            </p>
          )}

        </section>

      </div>

      {/* INCIDENT STATUS */}
      <section className="analytics-panel analytics-status-panel">

        <div className="analytics-panel-heading">
          <div>
            <h3>Incident Status Analysis</h3>
            <p>Current distribution of incident statuses</p>
          </div>
        </div>

        <div className="analytics-status-layout">

          <div className="analytics-status-chart">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {statusData.map((item) => (
                    <Cell key={item.name} fill={item.fill} />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    background: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="analytics-status-details">

            {statusData.map((item) => {
              const percentage = totalIncidents
                ? ((item.value / totalIncidents) * 100).toFixed(1)
                : 0

              return (
                <div className="analytics-status-item" key={item.name}>
                  <div className="analytics-status-info">
                    <span>
                      <i style={{ background: item.fill }}></i>
                      {item.name}
                    </span>

                    <strong>{item.value}</strong>
                  </div>

                  <div className="analytics-progress-track">
                    <div
                      className="analytics-progress-fill"
                      style={{
                        width: `${percentage}%`,
                        background: item.fill
                      }}
                    />
                  </div>

                  <small>{percentage}% of total incidents</small>
                </div>
              )
            })}

          </div>

        </div>

      </section>

    </div>
  )
}

export default Analytics
