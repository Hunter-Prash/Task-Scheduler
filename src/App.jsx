import { useState } from 'react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
  // tasks starts as an empty array
  const [tasks, setTasks] = useState([]);

  // temporary object for the form inputs
  const [newTask, setNewTask] = useState({
    description: '',
    priority: 'High',
    deadline: ''
  });

  // completed tasks array
  const [completed, setCompleted] = useState([]);

  const handleDeadline = (e) => {
    const selectedDate = new Date(e.target.value);
    const today = new Date();

    // Remove time from comparison (set hours, mins, secs to 0)
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      alert("Deadline cannot be in the past!");
      return;
    }

    setNewTask({ ...newTask, deadline: e.target.value });
  };

  const handleAdd = () => {
    if (!newTask.description) return;
    setTasks([...tasks, newTask]);
    setNewTask({ description: '', priority: 'High', deadline: '' });
  };

  const handleDelete = (idx) => {
    const temp = [...tasks];
    temp.splice(idx, 1);
    setTasks(temp);
  };

  const handleEdit = (idx) => {
    const temp = [...tasks];
    let ans = prompt('edit task', temp[idx].description);
    temp[idx] = {
      ...temp[idx],
      description: ans
    };
    setTasks(temp);
  };

  const handleCompleted = (idx) => {
    const taskToComplete = tasks[idx];
    const temp = [...tasks];
    temp.splice(idx, 1); // remove from upcoming tasks
    setTasks(temp);
    setCompleted(prev => [...prev, taskToComplete]); // add to completed tasks
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      {/* Task Input Row */}
      <motion.div
        className="flex flex-wrap items-center gap-3 justify-center mt-10 p-6 rounded-xl bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <input
          type="text"
          placeholder="Enter task..."
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          className="px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-60"
        />

        <label htmlFor="priority" className="sr-only">Choose priority:</label>
        <select
          id="priority"
          name="priority"
          value={newTask.priority}
          onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
          className="px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-36"
        >
          <option value="High">High</option>
          <option value="Mid">Mid</option>
          <option value="Low">Low</option>
        </select>

        <input
          type="date"
          value={newTask.deadline}
          onChange={handleDeadline}
          className="px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
          onClick={handleAdd}
        >
          Add Task
        </button>
      </motion.div>

      {/* Upcoming Tasks */}
      {tasks.length > 0 && (
        <motion.div
          className="mt-6 w-full max-w-md p-6 bg-white rounded-xl shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Upcoming Tasks</h2>
          <div className="flex flex-col gap-2">
            {tasks.map((task, idx) => (
              <motion.div
                key={idx}
                className="flex items-center px-4 py-2 bg-gray-100 rounded-lg shadow-sm text-gray-700"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                {/* Task info */}
                <div className="flex flex-col gap-1">
                  <span className="font-medium">{task.description}</span>
                  <div className="flex items-center gap-4 text-sm">
                    <span className={`font-semibold ${task.priority === 'High'
                        ? 'text-red-500'
                        : task.priority === 'Mid'
                          ? 'text-yellow-500'
                          : 'text-green-500'
                      }`}>
                      {task.priority}
                    </span>
                    <span className="text-gray-500">{task.deadline}</span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 ml-auto">
                  <button
                    onClick={() => handleEdit(idx)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition-all text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(idx)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-all text-sm"
                  >
                    Delete
                  </button>
                  <button
                    className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all text-sm"
                    onClick={() => handleCompleted(idx)}
                  >
                    Completed
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}


      {/* Completed Tasks Section */}
      {completed.length > 0 && (
        <motion.div
          className="mt-6 w-full max-w-md p-6 bg-white rounded-xl shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Completed Tasks</h2>
          <div className="flex flex-col gap-2">
            {completed.map((task, idx) => (
              <motion.div
                key={idx}
                className="flex justify-between items-center px-4 py-2 bg-gray-200 rounded-lg shadow-sm text-gray-700 line-through"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <span className="font-medium">{task.description}</span>
                <span className={`text-sm font-semibold ${task.priority === 'High' ? 'text-red-500' :
                  task.priority === 'Mid' ? 'text-yellow-500' :
                    'text-green-500'
                  }`}>
                  {task.priority}
                </span>
                <span className="text-sm text-gray-500">{task.deadline}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default App;
