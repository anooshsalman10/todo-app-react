import React from 'react';
import { useState } from 'react';
import './App.css';

function App() {
  const [item, setItem] = useState('');
  const [list, setList] = useState([]);

  // Add new task
  const addItem = () => {
    if (item.trim() === "") {
      alert("Enter a task first!");
      return;
    }
    setList([...list, { text: item, completed: false }]);
    setItem(''); // clear input
  };

  // Delete task
  const deleteItem = (indexToDelete) => {
    const updatedList = list.filter((_, index) => index !== indexToDelete);
    setList(updatedList);
  };

  // Toggle complete / undo
  const toggleComplete = (indexToToggle) => {
    const updatedList = list.map((task, index) => {
      if (index === indexToToggle) {
        return { ...task, completed: !task.completed }; // <- fixed
      }
      return task;
    });
    setList(updatedList);
  };

  // Edit task
  const editItem = (indexToEdit) => {
    const newText = prompt("Edit your task:", list[indexToEdit].text);
    if (newText === null || newText.trim() === "") return;

    const updatedList = list.map((task, index) => {
      if (index === indexToEdit) {
        return { ...task, text: newText };
      }
      return task;
    });
    setList(updatedList);
  };

  return (
    <>
      <div className="container max-w-md mx-auto p-4 bg-yellow-200 rounded-lg shadow">
        <h1 className="text-red-800 bg-yellow-400 text-xl font-medium border rounded-lg mx-4 px-4 py-2">Todo App-Task Manager</h1>

        {/* Input & Add button */}
        <div className="flex justify-center mt-4 cursor-pointer">
          <div className="inputField my-4 mx-6 gap-4 flex">
            <input className='px-4 py-2 border p-2 rounded' type="text" placeholder='Enter task here..' value={item}
              onChange={(e) => setItem(e.target.value)} />
            <button
              onClick={addItem}
              className=" px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-800 transition"
            >
              Add
            </button>
          </div>
        </div>

        {/* Task list */}
        <ul>
          {list.map((task, index) => (
            <li key={index} className="mb-2">
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                  marginRight: "10px",
                }}
              >
                {task.text}
              </span>

              <button
                onClick={() => toggleComplete(index)}
                className="bg-green-500 text-white px-2 py-1 rounded mr-2"
              >
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button
                onClick={() => editItem(index)}
                className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
              >
                Edit
              </button>

              <button
                onClick={() => deleteItem(index)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default App
