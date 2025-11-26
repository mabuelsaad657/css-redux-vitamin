import React from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="h3 text-center mb-4">Redux To-Do List</h1>
              <TaskForm />
              <TaskList />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
