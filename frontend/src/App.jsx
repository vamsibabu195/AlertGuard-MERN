
import { useState, useEffect } from 'react'
import './App.css'
import './Login.css'
import Alerts from './Alerts'
import Analytics from './Analytics'
import Incidents from './Incidents'

const API = 'http://localhost:5001/api'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')

    try {
      return savedUser && token ? JSON.parse(savedUser) : null
    } catch {
      return null
    }
  })

  const [stats, setStats] = useState(null)
  const [statsLoading, setStatsLoading] = useState(false)
  const [statsError, setStatsError] = useState('')
  const [activePage, setActivePage] = useState('Overview')

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setUser(null)
    setStats(null)
    setEmail('')
    setPassword('')
    setError('')
    setStatsError('')
    setActivePage('Overview')
  }

  // FETCH DASHBOARD STATISTICS
  const fetchStats = async () => {
    const token = localStorage.getItem('token')

    if (!token) return

    setStatsLoading(true)
    setStatsError('')

    try {
      const response = await fetch(`${API}/dashboard/stats`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const result = await response.json()

      if (response.status === 401 || response.status === 403) {
        handleLogout()
        return
      }

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to fetch dashboard statistics'
        )
      }

      setStats(result.data)
    } catch (err) {
      setStatsError(err.message || 'Unable to connect to server')
    } finally {
      setStatsLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchStats()
    }
  }, [user])

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Login failed')
      }

      const loggedInUser = {
        id: result.data.id,
        name: result.data.name,
        email: result.data.email,
        role: result.data.role
      }

      localStorage.setItem('token', result.data.token)
      localStorage.setItem('user', JSON.stringify(loggedInUser))

      setUser(loggedInUser)
      setActivePage('Overview')
    } catch (err) {
      setError(err.message || 'Unable to connect to server')
    } finally {
      setLoading(false)
    }
  }

  // LOGIN PAGE
  if (!user) {
    return (
      <div className="login-container">
        <div className="login-left">
          <div className="brand">
            <div className="brand-icon">A</div>
            <span>AlertGuard</span>
          </div>

          <div className="welcome-content">
            <div className="status-label">
              <span className="status-dot"></span>
              SYSTEM MONITORING PLATFORM
            </div>

            <h1>
              Stay ahead of
              <span> every incident.</span>
            </h1>

            <p>
              Monitor alerts, manage incidents, and keep your
              applications running smoothly with AlertGuard.
            </p>

            <div className="feature-list">
              <div>✓ Real-time alert monitoring</div>
              <div>✓ Centralized incident management</div>
              <div>✓ Secure role-based access</div>
            </div>
          </div>

          <div className="left-footer">
            © 2026 AlertGuard. All rights reserved.
          </div>
        </div>

        <div className="login-right">
          <div className="login-card">
            <div className="mobile-brand">
              <div className="brand-icon">A</div>
              <span>AlertGuard</span>
            </div>

            <div className="login-heading">
              <h2>Welcome back</h2>
              <p>Enter your credentials to access your account.</p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>

                <div className="password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {error && <div className="error-message">{error}</div>}

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign in'}
                {!loading && <span>→</span>}
              </button>
            </form>

            <div className="login-footer">
              Protected by AlertGuard authentication
            </div>
          </div>
        </div>
      </div>
    )
  }

  // DASHBOARD DATA
  const incidents = stats?.incidents || {}

  const cards = [
    {
      title: 'Total Alerts',
      value: stats?.totalAlerts ?? '--',
      icon: '◉',
      color: 'blue',
      description: 'All recorded alerts'
    },
    {
      title: 'Total Incidents',
      value: stats?.totalIncidents ?? '--',
      icon: '▤',
      color: 'purple',
      description: 'All recorded incidents'
    },
    {
      title: 'Open Incidents',
      value: incidents.open ?? '--',
      icon: '◷',
      color: 'orange',
      description: 'Awaiting resolution'
    },
    {
      title: 'Resolved Incidents',
      value: incidents.resolved ?? '--',
      icon: '✓',
      color: 'green',
      description: 'Successfully resolved'
    }
  ]

  const renderSeverity = (items) => {
    if (!items?.length) {
      return <p className="empty-state">No severity data available.</p>
    }

    const total = items.reduce((sum, item) => sum + item.count, 0)

    return items.map((item) => (
      <div className="severity-item" key={item.severity}>
        <div className="severity-info">
          <span>{item.severity}</span>
          <strong>{item.count}</strong>
        </div>

        <div className="severity-track">
          <div
            className={`severity-fill ${item.severity.toLowerCase()}`}
            style={{
              width: `${total ? (item.count / total) * 100 : 0}%`
            }}
          />
        </div>
      </div>
    ))
  }

  // MAIN DASHBOARD
  return (
    <div className="dashboard-layout">

      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <div className="brand-icon">A</div>
          <span>AlertGuard</span>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          {[
            { name: 'Overview', icon: '▦' },
            { name: 'Alerts', icon: '◉' },
            { name: 'Incidents', icon: '⚑' },
            { name: 'Analytics', icon: '▥' }
          ].map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? 'active' : ''
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user.name}</strong>
              <small>{user.role}</small>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>{activePage}</h1>
            <p>
              Welcome back, {user.name}. Here's your system overview.
            </p>
          </div>

          <div className="header-actions">
            <span className="system-status">
              <span className="status-dot"></span>
              System Monitor
            </span>

            <button
              className="refresh-button"
              onClick={fetchStats}
              disabled={statsLoading}
            >
              {statsLoading ? 'Refreshing...' : '↻ Refresh'}
            </button>
          </div>
        </header>

        {statsError && (
          <div className="dashboard-error">
            {statsError}
            <button onClick={fetchStats}>Retry</button>
          </div>
        )}

        {/* OVERVIEW PAGE */}
        {activePage === 'Overview' && (
          <>
            <div className="dashboard-welcome">
              <div>
                <span>ALERTGUARD OVERVIEW</span>
                <h2>Your applications, under control.</h2>
                <p>
                  Monitor alerts and track incidents from one place.
                </p>
              </div>

              <div className="welcome-symbol">AG</div>
            </div>

            <div className="stats-grid">
              {cards.map((card) => (
                <div className="stat-card" key={card.title}>
                  <div className={`stat-icon ${card.color}`}>
                    {card.icon}
                  </div>

                  <p>{card.title}</p>
                  <h2>{statsLoading && !stats ? '...' : card.value}</h2>
                  <small>{card.description}</small>
                </div>
              ))}
            </div>

            <div className="dashboard-content-grid">
              <section className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Alert Severity</h3>
                    <p>Distribution of recorded alerts</p>
                  </div>

                  <span className="panel-icon">◉</span>
                </div>

                {renderSeverity(stats?.alertSeverityDistribution)}
              </section>

              <section className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Incident Severity</h3>
                    <p>Distribution of recorded incidents</p>
                  </div>

                  <span className="panel-icon">⚑</span>
                </div>

                {renderSeverity(stats?.incidentSeverityDistribution)}
              </section>
            </div>

            <section className="dashboard-panel status-panel">
              <div className="panel-heading">
                <div>
                  <h3>Incident Status</h3>
                  <p>Current incident progress</p>
                </div>
              </div>

              <div className="incident-status-grid">
                <div>
                  <span className="status-indicator orange"></span>
                  <small>Open</small>
                  <strong>{incidents.open ?? '--'}</strong>
                </div>

                <div>
                  <span className="status-indicator blue"></span>
                  <small>In Progress</small>
                  <strong>{incidents.inProgress ?? '--'}</strong>
                </div>

                <div>
                  <span className="status-indicator green"></span>
                  <small>Resolved</small>
                  <strong>{incidents.resolved ?? '--'}</strong>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ALERTS PAGE */}
        {activePage === 'Alerts' && <Alerts />}


        {/* INCIDENTS PAGE */}
{activePage === 'Incidents' && <Incidents />}

       

        {/* ANALYTICS PAGE */}
        {activePage === 'Analytics' && (
          <Analytics stats={stats} />
        )}

        <footer className="dashboard-footer">
          © 2026 AlertGuard. All rights reserved.
          <span>Secure Monitoring Platform</span>
        </footer>

      </main>
    </div>
  )
}

export default App
