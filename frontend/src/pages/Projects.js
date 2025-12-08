// src/components/TaskTable.js
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Table from 'react-bootstrap/Table';

function StatusBadge({ status }) {
  const colorClass =
    status === 'Completed' ? 'success' :
    status === 'In Progress' ? 'warning' :
    status === 'To Do' ? 'secondary' : 'light';

  return <span className={`badge bg-${colorClass} text-white`}>{status}</span>;
}

export default function TaskTable() {
  const [tasks, setTasks]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch tasks');
        return res.json();
      })
      .then(data => setTasks(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading tasks…</p>;
  if (error)   return <p className="text-danger">Error: {error}</p>;

  return (
    <div className=" row container-fluid px-3 py-4" style={{maxWidth: 'auto'}}>  
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
        <h2>Tasks</h2>
        <button className="btn btn-primary mb-2">+ New Task</button>
      </div>

      <div className="col-md-12 table-responsive">            {/* responsive wrapper */}
        <Table striped hover bordered className="w-100 align-middle">
          <thead className="table-light">
            <tr>
              <th>Task</th>
              <th>Owner</th>
              <th>Priority</th>
              <th>Due On</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task._id || task.id}>
                <td>{task.name}</td>
                <td>{task.owners?.name || '-'}</td>
                <td>{task.priority || '-'}</td>
                <td>{task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : '-'
                  }</td>
                <td><StatusBadge status={task.status} /></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
