import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function StatusBadge({ status }) {
  const color =
    status === "Completed" ? "#2ecc71"
      : status === "In Progress" ? "#f39c12"
      : "#95a5a6";

  return (
    <span
      style={{
        padding: "4px 10px",
        backgroundColor: color,
        borderRadius: "12px",
        color: "white",
        fontSize: "0.75rem",
        fontWeight: 600
      }}
    >
      {status}
    </span>
  );
}

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate()

  useEffect(() => {
    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data));

    fetch("http://localhost:5000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  const filteredTasks = tasks.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          className="form-control"
          style={{
            maxWidth: "700px",
            borderRadius: "12px",
            height: "44px",
            fontSize: "1rem",
            paddingLeft: "18px",
            border: "1px solid"
          }}
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Projects</h3>

        <div className="d-flex align-items-center gap-2">
          <select className="form-select" style={{ width: "110px", borderRadius: 8 }}>
            <option>Filter</option>
          </select>

          <button className="btn btn-primary" style={{ borderRadius: 8 }} onClick={() => navigate('/add-project')}>
            + New Project
          </button>
        </div>
      </div>

      <div className="row g-4 mb-5">
        {filteredProjects.map((proj) => (
          <div key={proj.id} className="col-12 col-md-4">
            <div
              style={{
                borderRadius: "14px",
                background: "#f8f9fa",
                padding: "18px",
                minHeight: "190px",
                boxShadow: "0 0 4px rgba(0,0,0,0.06)"
              }}
            >
              <StatusBadge status={proj.status} />
              <h5 className="mt-3 mb-2 fw-bold">{proj.name}</h5>
              <p className="text-muted" style={{ fontSize: "0.9rem" }}>
                {proj.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3 mt-4">
        <h3 className="fw-bold mb-0">My Tasks</h3>

        <div className="d-flex align-items-center gap-2">
          <select className="form-select" style={{ width: "110px", borderRadius: 8 }}>
            <option>Filter</option>
          </select>

          <button className="btn btn-primary" style={{ borderRadius: 8 }} onClick={() => navigate('/add-task')}>
            + New Task
          </button>
        </div>
      </div>

      <div className="row g-4 mb-5">
        {filteredTasks.map((task) => (
          <div key={task.id} className="col-12 col-md-4">
            <div
              style={{
                borderRadius: "14px",
                background: "#f8f9fa",
                padding: "18px",
                minHeight: "190px",
                boxShadow: "0 0 4px rgba(0,0,0,0.06)"
              }}
            >
              <StatusBadge status={task.status} />
              <h5 className="mt-3 mb-1 fw-bold">{task.name}</h5>
              <p className="text-muted fw-semibold mb-2" style={{ fontSize: "0.85rem" }}>
                Due on: {task.dueDate}
              </p>

              <div className="d-flex align-items-center mt-2 gap-2">
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#eee"
                  }}
                ></div>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#eee"
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;
