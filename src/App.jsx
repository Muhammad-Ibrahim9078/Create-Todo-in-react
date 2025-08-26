import React, { useState } from 'react';

function App() {
   const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add & Update Todo
  const handleAdd = () => {
    if (input.trim() === "") return;

    let newTodos = [...todos];

    if (editIndex !== null) {
      // Edit karna
      newTodos.splice(editIndex, 1, input);
      setEditIndex(null);
    } else {
      // Add karna
      newTodos.push(input);
    }

    setTodos(newTodos);
    setInput("");
  };

  // Delete One
  const handleDelete = (index) => {
    let newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  // Edit Btn
  const handleEdit = (index) => {
    setInput(todos[index]);
    setEditIndex(index);
  };

  // Delete All
  const handleDeleteAll = () => {
    setTodos([]);
    setEditIndex(null);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-5"> Todo List</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write todo..."
            className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
          <button
            onClick={handleDeleteAll}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Clear
          </button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg shadow-sm"
            >
              <span>{todo}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="bg-yellow-400 px-3 py-1 rounded-lg hover:bg-yellow-500 text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600 text-white"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App
