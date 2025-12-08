import React, { useState } from "react";
import axios from "axios";

const AddProjectForm = () => {
  const [form, setForm] = useState({ name: "", description: "", status: "In Progress" });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/projects", form)
    } catch (error) {
      console.error("Error adding project", error);
      alert("Something went wrong while adding project");
    }
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4 fw-bold">Add New Project</h3>
      <form onSubmit={handleSubmit}>
        <div className="row gy-3">
          <div className="col-12 col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Project Name"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="col-12">
            <textarea
              className="form-control"
              rows={4}
              placeholder="Project Description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-6">
            <select
              className="form-select"
              value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value })}
            >
              <option>In Progress</option>
              <option>Completed</option>
              <option>Not Started</option>
            </select>
          </div>

          <div className="col-12">
            <button className="btn btn-primary w-100">Save Project</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProjectForm;
