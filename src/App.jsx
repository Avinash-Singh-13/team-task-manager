import { useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  Check,
  ChevronRight,
  ClipboardList,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users
} from "lucide-react";
import { api, clearToken, getToken, setToken } from "./api";

const emptyTask = {
  title: "",
  description: "",
  dueDate: "",
  priority: "Medium",
  assignedTo: ""
};

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const payload = mode === "signup" ? form : { email: form.email, password: form.password };
      const result = await api(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(payload)
      });
      setToken(result.token);
      onAuth(result.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="login-page">
      <section className="login-photo">
        <div className="login-brand">
          <ClipboardList />
          <span>Team Task Manager</span>
        </div>
        <blockquote>
          Great teams do not just finish tasks. They make ownership visible.
        </blockquote>
        <div className="login-tags">
          <span>JWT Auth</span>
          <span>Admin / Member</span>
          <span>Railway Ready</span>
        </div>
      </section>

      <section className="login-card">
        <p className="eyebrow">{mode === "signup" ? "Create account" : "Secure login"}</p>
        <h1>{mode === "signup" ? "Start managing team projects" : "Welcome back to your workspace"}</h1>
        <form className="form" onSubmit={submit}>
          <div className="mode-switch">
            <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>
              Login
            </button>
            <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")}>
              Sign up
            </button>
          </div>

          {mode === "signup" && (
            <label>
              Name
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              minLength={6}
            />
          </label>

          {error && <p className="error">{error}</p>}
          <button className="primary large" type="submit">
            {mode === "signup" ? "Create account" : "Login"}
            <ChevronRight size={18} />
          </button>
        </form>
      </section>
    </main>
  );
}

function Dashboard({ dashboard }) {
  const statuses = [
    { label: "To Do", value: dashboard.todo_tasks, className: "todo" },
    { label: "In Progress", value: dashboard.progress_tasks, className: "progress" },
    { label: "Done", value: dashboard.done_tasks, className: "done" }
  ];
  const maxStatus = Math.max(1, ...statuses.map((status) => status.value));
  const maxUser = Math.max(1, ...(dashboard.tasks_per_user || []).map((item) => item.count));

  return (
    <section className="dashboard">
      <article className="total-tile">
        <span>Total tasks</span>
        <strong>{dashboard.total_tasks}</strong>
        <small>{dashboard.overdue_tasks} overdue</small>
      </article>
      <article className="status-tile">
        <h2>Tasks by status</h2>
        {statuses.map((status) => (
          <div className="status-line" key={status.label}>
            <span>{status.label}</span>
            <b><i className={status.className} style={{ width: `${(status.value / maxStatus) * 100}%` }} /></b>
            <strong>{status.value}</strong>
          </div>
        ))}
      </article>
      <article className="workload-tile">
        <h2>Tasks per user</h2>
        {(dashboard.tasks_per_user || []).map((item) => (
          <div className="user-line" key={item.name}>
            <span>{item.name}</span>
            <b><i style={{ width: `${(item.count / maxUser) * 100}%` }} /></b>
            <strong>{item.count}</strong>
          </div>
        ))}
      </article>
    </section>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [projectForm, setProjectForm] = useState({ name: "", description: "" });
  const [taskForm, setTaskForm] = useState(emptyTask);
  const [memberEmail, setMemberEmail] = useState("");
  const [error, setError] = useState("");

  const selectedProject = useMemo(
    () => projects.find((item) => item.id === selectedId),
    [projects, selectedId]
  );
  const isAdmin = project?.role === "Admin";

  async function loadProjects() {
    const data = await api("/projects");
    setProjects(data);
    if (!selectedId && data[0]) {
      setSelectedId(data[0].id);
    }
  }

  async function loadDashboard() {
    setDashboard(await api("/dashboard"));
  }

  async function loadProject(id) {
    if (!id) return;
    const [projectData, taskData] = await Promise.all([
      api(`/projects/${id}`),
      api(`/projects/${id}/tasks`)
    ]);
    setProject(projectData);
    setTasks(taskData);
  }

  useEffect(() => {
    if (getToken()) {
      loadProjects().then(loadDashboard).catch(() => clearToken());
      setUser({ authenticated: true });
    }
  }, []);

  useEffect(() => {
    loadProject(selectedId).catch((err) => setError(err.message));
  }, [selectedId]);

  async function createProject(event) {
    event.preventDefault();
    setError("");
    try {
      await api("/projects", { method: "POST", body: JSON.stringify(projectForm) });
      setProjectForm({ name: "", description: "" });
      await loadProjects();
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  }

  async function addMember(event) {
    event.preventDefault();
    setError("");
    try {
      await api(`/projects/${selectedId}/members`, {
        method: "POST",
        body: JSON.stringify({ email: memberEmail })
      });
      setMemberEmail("");
      await loadProject(selectedId);
    } catch (err) {
      setError(err.message);
    }
  }

  async function createTask(event) {
    event.preventDefault();
    setError("");
    try {
      await api(`/projects/${selectedId}/tasks`, {
        method: "POST",
        body: JSON.stringify({
          ...taskForm,
          assignedTo: taskForm.assignedTo ? Number(taskForm.assignedTo) : null
        })
      });
      setTaskForm(emptyTask);
      await loadProject(selectedId);
      await loadProjects();
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateStatus(taskId, status) {
    await api(`/tasks/${taskId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status })
    });
    await loadProject(selectedId);
    await loadDashboard();
  }

  async function removeMember(userId) {
    await api(`/projects/${selectedId}/members/${userId}`, { method: "DELETE" });
    await loadProject(selectedId);
  }

  async function deleteTask(taskId) {
    await api(`/tasks/${taskId}`, { method: "DELETE" });
    await loadProject(selectedId);
    await loadProjects();
    await loadDashboard();
  }

  function logout() {
    clearToken();
    setUser(null);
    setProjects([]);
    setProject(null);
    setSelectedId(null);
  }

  if (!user) {
    return (
      <AuthScreen
        onAuth={(authUser) => {
          setUser(authUser);
          loadProjects();
          loadDashboard();
        }}
      />
    );
  }

  return (
    <main className="app">
      <header className="topnav">
        <div className="logo">
          <ClipboardList />
          <span>Team Task Manager</span>
        </div>
        <button className="secondary" onClick={logout}>
          <LogOut size={17} /> Logout
        </button>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">Assessment-ready full stack app</p>
          <h1>Projects, roles, tasks, and progress tracking in one workspace.</h1>
        </div>
        <form className="project-form" onSubmit={createProject}>
          <input
            placeholder="Project name"
            value={projectForm.name}
            onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
            required
          />
          <input
            placeholder="Project description"
            value={projectForm.description}
            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
          />
          <button className="primary" type="submit">
            <Plus size={17} /> Create project
          </button>
        </form>
      </section>

      <section className="layout">
        <aside className="project-panel">
          <div className="panel-title">
            <span>Projects</span>
            <small>{projects.length}</small>
          </div>
          <div className="project-list">
            {projects.map((item) => {
              const progress = item.task_count ? Math.round((item.done_count / item.task_count) * 100) : 0;
              return (
                <button
                  className={item.id === selectedId ? "active" : ""}
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span>{item.name}</span>
                  <small>{item.role} - {item.done_count}/{item.task_count} done</small>
                  <b><i style={{ width: `${progress}%` }} /></b>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="workspace">
          <section className="project-header">
            <div>
              <p className="eyebrow">{selectedProject?.role || "Workspace"}</p>
              <h2>{selectedProject?.name || "Create your first project"}</h2>
              <p>{project?.description || "Create a project to unlock task and member management."}</p>
            </div>
            {isAdmin && (
              <span className="admin-pill">
                <ShieldCheck size={17} /> Admin
              </span>
            )}
          </section>

          {dashboard && <Dashboard dashboard={dashboard} />}
          {error && <p className="error">{error}</p>}

          {project && (
            <section className="work-area">
              <section className="board">
                <div className="section-heading">
                  <div>
                    <h2>Task workflow</h2>
                    <p>Members see assigned tasks only. Admins manage every task.</p>
                  </div>
                  <strong>{tasks.length} tasks</strong>
                </div>

                <div className="lanes">
                  {["To Do", "In Progress", "Done"].map((status) => (
                    <div className="lane" key={status}>
                      <div className="lane-head">
                        <h3>{status}</h3>
                        <span>{tasks.filter((task) => task.status === status).length}</span>
                      </div>
                      {tasks.filter((task) => task.status === status).length === 0 && (
                        <div className="empty">No tasks</div>
                      )}
                      {tasks.filter((task) => task.status === status).map((task) => (
                        <article className="task" key={task.id}>
                          <div className="task-meta">
                            <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                            <span><CalendarClock size={14} /> {new Date(task.due_date).toLocaleDateString()}</span>
                          </div>
                          <h4>{task.title}</h4>
                          <p>{task.description}</p>
                          <div className="owner">
                            <Users size={15} />
                            {task.assigned_to_name || "Unassigned"}
                          </div>
                          <div className="task-actions">
                            <select value={task.status} onChange={(e) => updateStatus(task.id, e.target.value)}>
                              <option>To Do</option>
                              <option>In Progress</option>
                              <option>Done</option>
                            </select>
                            {isAdmin && (
                              <button className="icon danger" title="Delete task" onClick={() => deleteTask(task.id)}>
                                <Trash2 size={16} />
                              </button>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              </section>

              <aside className="admin-panel">
                {isAdmin && (
                  <section className="card">
                    <h2>Create task</h2>
                    <form className="form" onSubmit={createTask}>
                      <input
                        placeholder="Task title"
                        value={taskForm.title}
                        onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                        required
                      />
                      <textarea
                        placeholder="Description"
                        value={taskForm.description}
                        onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                      />
                      <input
                        type="date"
                        value={taskForm.dueDate}
                        onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                        required
                      />
                      <div className="split">
                        <select
                          value={taskForm.priority}
                          onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                        >
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                        </select>
                        <select
                          value={taskForm.assignedTo}
                          onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
                        >
                          <option value="">Unassigned</option>
                          {project.members.map((member) => (
                            <option key={member.id} value={member.id}>
                              {member.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <button className="primary" type="submit">
                        <Plus size={17} /> Add task
                      </button>
                    </form>
                  </section>
                )}

                <section className="card">
                  <h2>Members</h2>
                  {isAdmin && (
                    <form className="member-form" onSubmit={addMember}>
                      <input
                        type="email"
                        placeholder="Member email"
                        value={memberEmail}
                        onChange={(e) => setMemberEmail(e.target.value)}
                        required
                      />
                      <button className="icon" title="Add member" type="submit">
                        <UserPlus size={17} />
                      </button>
                    </form>
                  )}
                  <div className="members">
                    {project.members.map((member) => (
                      <div className="member" key={member.id}>
                        <div>
                          <strong>{member.name}</strong>
                          <span>{member.email}</span>
                        </div>
                        <small>{member.role}</small>
                        {isAdmin && member.role !== "Admin" && (
                          <button className="icon danger" title="Remove member" onClick={() => removeMember(member.id)}>
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="card rules">
                  <h2>Role rules</h2>
                  <div><Check size={16} /> Admin manages users and tasks</div>
                  <div><Check size={16} /> Members update assigned tasks only</div>
                </section>
              </aside>
            </section>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
