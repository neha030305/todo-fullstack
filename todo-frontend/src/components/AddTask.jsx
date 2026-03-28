import { useState } from "react";
import API from "../services/api";

export default function AddTask({ refresh }) {

  const user = JSON.parse(localStorage.getItem("user"));

  const [data, setData] = useState({
    title: "",
    description: "",
    status: "PENDING",
    priority: "LOW",
    dueDate: ""
  });

  const handleAdd = async () => {

    // 🔥 VALIDATION (IMPORTANT)
    if (!data.title.trim()) {
      alert("Title is required ❗");
      return;
    }

    if (!data.dueDate) {
      alert("Due Date is required ❗");
      return;
    }

    try {
      await API.post("/tasks/add", {
        ...data,
        userId: user.id
      });

      // reset
      setData({
        title: "",
        description: "",
        status: "PENDING",
        priority: "LOW",
        dueDate: ""
      });

      refresh();

    } catch (err) {
      console.error(err);
      alert("Something went wrong ❌");
    }
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    minWidth: "140px"
  };

  const btnStyle = {
    padding: "10px 16px",
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  };

  return (
    <div style={{ marginBottom: "30px" }}>

      <h3 style={{ textAlign: "center", marginBottom: "15px" }}>
        Add Task
      </h3>

      <div style={{
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center"
      }}>

        <input
          placeholder="Title"
          value={data.title}
          onChange={(e)=>setData({...data, title:e.target.value})}
          style={inputStyle}
        />

        <input
          placeholder="Description"
          value={data.description}
          onChange={(e)=>setData({...data, description:e.target.value})}
          style={inputStyle}
        />

        <select
          value={data.status}
          onChange={(e)=>setData({...data, status:e.target.value})}
          style={inputStyle}
        >
          <option value="PENDING">PENDING</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        <select
          value={data.priority}
          onChange={(e)=>setData({...data, priority:e.target.value})}
          style={inputStyle}
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <input
          type="date"
          value={data.dueDate}
          onChange={(e)=>setData({...data, dueDate:e.target.value})}
          style={inputStyle}
        />

        <button onClick={handleAdd} style={btnStyle}>
          ➕ Add Task
        </button>

      </div>
    </div>
  );
}