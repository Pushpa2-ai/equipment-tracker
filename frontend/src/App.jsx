
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  Anchor,
  Bell,
  Box,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Radio,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Wrench,
  X,
} from "lucide-react";

import {
  loginUser,
  getEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from "./services/api";

const STATUS = {
  AVAILABLE: "Available",
  IN_USE: "In Use",
  MAINTENANCE: "Maintenance",
};

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(username, password);
      onLogin(data);
    } catch (err) {
      setError(
        err.response?.data?.non_field_errors?.[0] ||
        err.response?.data?.detail ||
        "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={submit}>
        <div className="brand-mark"><Anchor size={25} /></div>
        <div className="brand-name">Equip<span>Track</span></div>
        <p className="login-subtitle">Marine Equipment Management</p>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to access your equipment dashboard.</p>

        <label>Username</label>
        <input value={username} onChange={e => setUsername(e.target.value)} required placeholder="Enter username" />

        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Enter password" />

        {error && <div className="error-message">{error}</div>}

        <button className="primary-button full-button" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function EquipmentModal({ item, onClose, onSave }) {
  const [name, setName] = useState(item?.name || "");
  const [type, setType] = useState(item?.type || "");
  const [status, setStatus] = useState(item?.status || "AVAILABLE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await onSave({ name: name.trim(), type: type.trim(), status });
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.name?.[0] ||
        err.response?.data?.type?.[0] ||
        "Unable to save equipment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop">
      <form className="equipment-modal" onSubmit={submit}>
        <div className="modal-heading">
          <div>
            <h2>{item ? "Edit equipment" : "Add equipment"}</h2>
            <p>Enter the equipment details below.</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose}><X /></button>
        </div>

        <label>Equipment name</label>
        <input value={name} onChange={e => setName(e.target.value)} required maxLength={150} placeholder="e.g. Inspection ROV" />

        <label>Equipment type</label>
        <input value={type} onChange={e => setType(e.target.value)} required maxLength={100} placeholder="e.g. ROV" />

        <label>Equipment status</label>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="AVAILABLE">Available</option>
          <option value="IN_USE">In Use</option>
          <option value="MAINTENANCE">Maintenance</option>
        </select>

        {error && <div className="error-message">{error}</div>}

        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
          <button className="primary-button" disabled={loading}>
            {loading ? "Saving..." : item ? "Save changes" : "Add equipment"}
          </button>
        </div>
      </form>
    </div>
  );
}

function StatusBadge({ status }) {
  const className = {
    AVAILABLE: "status-available",
    IN_USE: "status-in-use",
    MAINTENANCE: "status-maintenance",
  }[status] || "status-available";

  return <span className={`status-badge ${className}`}>{STATUS[status] || status}</span>;
}

function Sidebar({ active, setActive, onLogout, mobileOpen, setMobileOpen }) {
  const links = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Equipment", icon: Box },
  ];

  return (
    <>
      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark small"><Anchor size={21} /></div>
          <div>
            <div className="sidebar-brand-name">EquipTrack</div>
            <div className="sidebar-brand-caption">MARINE TECHNOLOGY</div>
          </div>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {links.map(link => {
            const Icon = link.icon;
            return (
              <button
                key={link.label}
                className={`nav-link ${active === link.label ? "nav-active" : ""}`}
                onClick={() => {
                  setActive(link.label);
                  setMobileOpen(false);
                  document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Icon size={18} />
                {link.label}
                {active === link.label && <ChevronRight className="nav-chevron" size={15} />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-section-label">SYSTEM</div>
          <div className="system-status"><span className="online-dot" /> System operational</div>
          <button className="nav-link logout-link" onClick={onLogout}>
            <LogOut size={18} /> Sign out
          </button>
          <div className="sidebar-footer">EQUIPMENT TRACKER · 2026</div>
        </div>
      </aside>
    </>
  );
}

function StatCard({ title, value, detail, icon: Icon, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon"><Icon size={20} /></div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-detail">{detail}</div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [equipment, setEquipment] = useState([]);
  const [search, setSearch] = useState("");
  const [modalItem, setModalItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const loadEquipment = useCallback(async () => {
    try {
      const data = await getEquipment();
      setEquipment(Array.isArray(data) ? data : data.results || []);
      setError("");
    } catch (err) {
      if (err.response?.status === 401) {
        onLogout();
        return;
      }
      setError("Could not load equipment. Please check the backend connection.");
    } finally {
      setLoading(false);
    }
  }, [onLogout]);

  useEffect(() => {
    loadEquipment();
  }, [loadEquipment]);

  useEffect(() => {
    let socket;
    let reconnectTimer;
    let activeConnection = true;

    function connect() {
      socket = new WebSocket(import.meta.env.VITE_WS_URL);

      socket.onopen = () => {
        if (activeConnection) setConnected(true);
      };

      socket.onmessage = () => {
        if (activeConnection) loadEquipment();
      };

      socket.onclose = () => {
        if (activeConnection) {
          setConnected(false);
          reconnectTimer = setTimeout(connect, 3000);
        }
      };

      socket.onerror = () => socket.close();
    }

    connect();

    return () => {
      activeConnection = false;
      clearTimeout(reconnectTimer);
      socket?.close();
    };
  }, [loadEquipment]);

  async function saveEquipment(data) {
    if (modalItem) {
      await updateEquipment(modalItem.id, data);
    } else {
      await createEquipment(data);
    }
    await loadEquipment();
  }

  async function removeEquipment(item) {
    if (!window.confirm(`Delete ${item.name}?`)) return;

    try {
      await deleteEquipment(item.id);
      await loadEquipment();
    } catch {
      setError("Unable to delete this equipment.");
    }
  }

  const filtered = useMemo(() => equipment.filter(item =>
    `${item.name} ${item.type} ${item.status}`.toLowerCase().includes(search.toLowerCase())
  ), [equipment, search]);

  const available = equipment.filter(item => item.status === "AVAILABLE").length;
  const inUse = equipment.filter(item => item.status === "IN_USE").length;
  const maintenance = equipment.filter(item => item.status === "MAINTENANCE").length;
  const total = equipment.length || 0;

  const recent = [...equipment].slice(0, 4);

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        onLogout={onLogout}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)}><Menu /></button>
          <div className="breadcrumb">Workspace <ChevronRight size={14} /> <strong>{active}</strong></div>
          <div className="topbar-right">
            <div className={`connection-pill ${connected ? "connected" : ""}`}>
              <span className="online-dot" />
              {connected ? "Live connection" : "Connecting"}
            </div>
            <button className="top-icon" title="Notifications"><Bell size={19} /><i /></button>
            <div className="profile-avatar">{user.username?.charAt(0).toUpperCase()}</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">OPERATIONS OVERVIEW</div>
              <h1>Equipment Dashboard</h1>
              <p>Monitor and manage your marine equipment inventory.</p>
            </div>
            <button className="primary-button add-button" onClick={() => {
              setModalItem(null);
              setModalOpen(true);
            }}>
              <Plus size={18} /> Add Equipment
            </button>
          </div>

          <section className="hero-banner">
            <div className="hero-content">
              <div className="hero-tag"><span /> MARINE OPERATIONS</div>
              <h2>ROV & Field Equipment Tracker</h2>
              <p>Track <b>•</b> Allocate <b>•</b> Maintain <b>•</b> Deploy</p>
              <div className="hero-wave" />
            </div>
            <div className="rov-art" aria-hidden="true">
              <div className="rov-cable" />
              <div className="rov-body">
                <div className="rov-window" />
                <div className="rov-light light-one" />
                <div className="rov-light light-two" />
                <div className="rov-arm" />
                <div className="rov-leg leg-one" />
                <div className="rov-leg leg-two" />
                <span>ROV</span>
              </div>
              <div className="rov-glow" />
            </div>
            <div className="hero-decoration decoration-one" />
            <div className="hero-decoration decoration-two" />
          </section>

          <section className="stats-grid">
            <StatCard title="Total Equipment" value={total} detail="Registered equipment" icon={LayersIcon} color="stat-blue" />
            <StatCard title="Available" value={available} detail="Ready for deployment" icon={CheckCircle2} color="stat-green" />
            <StatCard title="In Use" value={inUse} detail="Currently deployed" icon={Activity} color="stat-cyan" />
            <StatCard title="Under Maintenance" value={maintenance} detail="Requires attention" icon={Wrench} color="stat-orange" />
          </section>

          <section className="content-grid">
            <div className="panel status-panel">
              <div className="panel-heading">
                <div>
                  <h3>Equipment Status</h3>
                  <p>Current inventory distribution</p>
                </div>
                <span className="panel-menu">•••</span>
              </div>

              <div className="chart-content">
                <div className="donut-wrap">
                  <div
                    className="donut-chart"
                    style={{
                      background: `conic-gradient(#12b886 0% ${total ? available / total * 100 : 0}%, #3995e8 ${total ? available / total * 100 : 0}% ${total ? (available + inUse) / total * 100 : 0}%, #f5a742 ${total ? (available + inUse) / total * 100 : 0}% 100%)`,
                    }}
                  >
                    <div className="donut-hole">
                      <strong>{total}</strong>
                      <span>Total</span>
                    </div>
                  </div>
                </div>
                <div className="chart-legend">
                  <Legend color="#12b886" label="Available" value={total ? `${Math.round(available / total * 100)}%` : "0%"} />
                  <Legend color="#3995e8" label="In Use" value={total ? `${Math.round(inUse / total * 100)}%` : "0%"} />
                  <Legend color="#f5a742" label="Maintenance" value={total ? `${Math.round(maintenance / total * 100)}%` : "0%"} />
                </div>
              </div>
            </div>

            <div className="panel quick-panel">
              <div className="panel-heading">
                <div>
                  <h3>Quick Actions</h3>
                  <p>Common equipment tasks</p>
                </div>
              </div>
              <div className="quick-actions">
                <button onClick={() => {
                  setModalItem(null);
                  setModalOpen(true);
                }}>
                  <span className="quick-icon"><Plus /></span>
                  <span>Add equipment</span>
                </button>
                <button onClick={() => {
                  setActive("Equipment");
                  document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" });
                }}>
                  <span className="quick-icon"><ClipboardList /></span>
                  <span>View inventory</span>
                </button>
                <button onClick={() => loadEquipment()}>
                  <span className="quick-icon"><Activity /></span>
                  <span>Refresh data</span>
                </button>
              </div>
            </div>
          </section>

          <section className="bottom-grid">
            <div className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Equipment</h3>
                  <p>Latest records in your inventory</p>
                </div>
                <button className="text-link" onClick={() => {
                  setActive("Equipment");
                  document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" });
                }}>View all <ChevronRight size={14} /></button>
              </div>

              {recent.length ? recent.map(item => (
                <div className="activity-row" key={item.id}>
                  <div className="activity-icon"><Box size={16} /></div>
                  <div className="activity-info">
                    <strong>{item.name}</strong>
                    <span>{item.type}</span>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              )) : (
                <div className="empty-small">No equipment records yet.</div>
              )}
            </div>

            <div className="panel system-panel">
              <div className="panel-heading">
                <div>
                  <h3>System Overview</h3>
                  <p>Application connection status</p>
                </div>
              </div>
              <div className="system-row">
                <div className="system-icon"><ShieldCheck size={18} /></div>
                <div><strong>Backend API</strong><span>Equipment service</span></div>
                <span className="mini-status">Active</span>
              </div>
              <div className="system-row">
                <div className="system-icon"><Radio size={18} /></div>
                <div><strong>Live updates</strong><span>WebSocket connection</span></div>
                <span className={`mini-status ${connected ? "" : "mini-offline"}`}>{connected ? "Connected" : "Offline"}</span>
              </div>
            </div>
          </section>

          <section className="panel inventory-panel" id="inventory">
            <div className="inventory-heading">
              <div>
                <h3>Equipment Inventory</h3>
                <p>Manage all registered equipment</p>
              </div>
              <div className="inventory-tools">
                <div className="search-box">
                  <Search size={17} />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search equipment..." />
                </div>
                <button className="primary-button compact-button" onClick={() => {
                  setModalItem(null);
                  setModalOpen(true);
                }}><Plus size={16} /> Add</button>
              </div>
            </div>

            {error && <div className="error-message inventory-error">{error}</div>}

            {loading ? (
              <div className="table-empty">Loading equipment...</div>
            ) : filtered.length === 0 ? (
              <div className="table-empty">
                <Box size={32} />
                <strong>No equipment found</strong>
                <span>Add your first equipment record to get started.</span>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="equipment-table">
                  <thead>
                    <tr>
                      <th>Equipment</th>
                      <th>Type</th>
                      <th>Equipment ID</th>
                      <th>Status</th>
                      <th className="align-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="equipment-name-cell">
                            <div className="equipment-table-icon"><Box size={17} /></div>
                            <strong>{item.name}</strong>
                          </div>
                        </td>
                        <td>{item.type}</td>
                        <td><span className="equipment-id">EQ-{String(item.id).padStart(4, "0")}</span></td>
                        <td><StatusBadge status={item.status} /></td>
                        <td>
                          <div className="table-actions">
                            <button title="Edit equipment" onClick={() => {
                              setModalItem(item);
                              setModalOpen(true);
                            }}><Pencil size={16} /></button>
                            <button title="Delete equipment" className="delete-action" onClick={() => removeEquipment(item)}><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <footer className="page-footer">
            <span>EquipTrack · Equipment Management System</span>
            <span>Built for marine equipment operations</span>
          </footer>
        </div>
      </main>

      {modalOpen && (
        <EquipmentModal
          item={modalItem}
          onClose={() => setModalOpen(false)}
          onSave={saveEquipment}
        />
      )}
    </div>
  );
}

function LayersIcon(props) {
  return <Box {...props} />;
}

function Legend({ color, label, value }) {
  return (
    <div className="legend-row">
      <span className="legend-dot" style={{ background: color }} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  function handleLogin(data) {
    localStorage.setItem("access_token", data.access);
    localStorage.setItem("refresh_token", data.refresh);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  }

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return user
    ? <Dashboard user={user} onLogout={handleLogout} />
    : <Login onLogin={handleLogin} />;
}
