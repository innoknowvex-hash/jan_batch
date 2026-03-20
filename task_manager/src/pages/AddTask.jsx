import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AddTask() {
  const [title, setTitle] = useState("");
  const inputRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleSubmit = () => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false
    };

    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    localStorage.setItem("tasks", JSON.stringify([...stored, newTask]));
    navigate("/");
  };

  return (
    <div>
      <h2>Add Task</h2>
      <input
        ref={inputRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddTask