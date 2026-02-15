import React, { useState } from 'react';

const TaskManagerDemo = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Refactor authentication module', completed: true, priority: 'high' },
    { id: 2, text: 'Add dark mode toggle', completed: false, priority: 'medium' },
    { id: 3, text: 'Write unit tests', completed: false, priority: 'high' },
  ]);

  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');

  const addTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask,
        completed: false,
        priority: 'medium'
      };
      setTasks([...tasks, task]);
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return task.priority === filter;
  });

  return (
    <div className="taskmanager-demo">
      <div className="demo-header">
        <h3>📋 Task Manager Pro - React + Firebase</h3>
        <p>Gestion de tâches en temps réel</p>
      </div>

      <div className="taskmanager-grid">
        <div className="task-input-section">
          <div className="input-group">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Nouvelle tâche..."
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
            <button onClick={addTask} className="add-task-btn">
              + Ajouter
            </button>
          </div>
        </div>

        <div className="task-filters">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            Toutes ({tasks.length})
          </button>
          <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>
            Actives ({tasks.filter(t => !t.completed).length})
          </button>
          <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>
            Terminées ({tasks.filter(t => t.completed).length})
          </button>
        </div>

        <div className="tasks-list">
          {filteredTasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="task-checkbox"
                />
                <span className="task-text">{task.text}</span>
                <span className={`priority-badge ${task.priority}`}>
                  {task.priority === 'high' ? '🔥' : '⚡'}
                </span>
              </div>
              <button onClick={() => deleteTask(task.id)} className="delete-task-btn">
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="task-stats">
          <div className="stat-card">
            <h5>Total</h5>
            <p className="stat-number">{tasks.length}</p>
          </div>
          <div className="stat-card">
            <h5>Terminées</h5>
            <p className="stat-number">{tasks.filter(t => t.completed).length}</p>
          </div>
          <div className="stat-card">
            <h5>En cours</h5>
            <p className="stat-number">{tasks.filter(t => !t.completed).length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskManagerDemo;