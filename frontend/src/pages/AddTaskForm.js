// src/components/AddTaskForm.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {MultiSelect} from "react-multi-select-component";

const AddTaskForm = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    project: "",
    team: "",
    owners: [],        
    tags: [],          
    timeToComplete: "",
    dueDate: "",
    status: "To Do"
  });

  useEffect(() => {
    axios.get("http://localhost:5000/projects").then(res => setProjects(res.data));
    axios.get("http://localhost:5000/teams").then(res => setTeams(res.data));
    axios.get("http://localhost:5000/users").then(res => setUsers(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = {
      name: form.name,
      project: form.project,
      team: form.team,
      owners: form.owners.map(o => o.value),  
      tags: form.tags.map(t => t.value),        
      timeToComplete: Number(form.timeToComplete),
      dueDate: form.dueDate,
      status: form.status
    };

    try {
      await axios.post("http://localhost:5000/tasks", body);
      alert('Task added successfully')
      navigate(`/`);
    } catch (error) {
      console.error(error);
    }
  };

  const ownerOptions = users.map(u => ({ label: u.name, value: u._id }));
  
  const tagOptions = [
    { label: "Urgent", value: "Urgent" },
    { label: "Bug", value: "Bug" },
    { label: "Feature", value: "Feature" },
    { label: "Improvement", value: "Improvement" }
  ];

  return (
    <div className="container py-4">
      <h3 className="mb-4 fw-bold">Create New Task</h3>
      <form onSubmit={handleSubmit}>
        <div className="row gy-3">

          <div className="col-12">
            <input
              type="text"
              className="form-control"
              placeholder="Task Name"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-6">
            <select
              className="form-select"
              required
              value={form.project}
              onChange={e => setForm({ ...form, project: e.target.value })}
            >
              <option value="">Select Project</option>
              {projects.map(p => (
                <option key={p._id} value={p._id}>{p.name || p.title}</option>
              ))}
            </select>
          </div>

          <div className="col-12 col-md-6">
            <select
              className="form-select"
              required
              value={form.team}
              onChange={e => setForm({ ...form, team: e.target.value })}
            >
              <option value="">Select Team</option>
              {teams.map(t => (
                <option key={t._id} value={t._id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">Assign Owners</label>
            <MultiSelect
              options={ownerOptions}
              value={form.owners}
              onChange={selected => setForm({ ...form, owners: selected })}
              labelledBy="Select owners"
              className="form-control"
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">Tags</label>
            <MultiSelect
              options={tagOptions}
              value={form.tags}
              onChange={selected => setForm({ ...form, tags: selected })}
              labelledBy="Select tags"
              className="form-control"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="number"
              className="form-control"
              placeholder="Estimated Time"
              required
              value={form.timeToComplete}
              onChange={e => setForm({ ...form, timeToComplete: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-6">
            <label>Due Date</label>
            <input
              type="date"
              className="form-control"
              required
              value={form.dueDate}
              onChange={e => setForm({ ...form, dueDate: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-6">
            <select
              className="form-select"
              required
              value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value })}
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary w-100">
              Create Task
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddTaskForm;
