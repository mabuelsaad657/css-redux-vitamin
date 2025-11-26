import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleDelete = (index) => {
    dispatch({ type: 'DELETE_TASK', payload: index });
  };

  if (tasks.length === 0) {
    return <p className="text-muted mb-0">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="list-group">
      {tasks.map((task, idx) => (
        <li
          key={idx}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <span>{task}</span>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => handleDelete(idx)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
