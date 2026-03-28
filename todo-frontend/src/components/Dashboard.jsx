import { useEffect, useState } from "react";
import API from "../services/api";
import AddTask from "./AddTask";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const loadTasks = async () => {
    try {
      const res = await API.get(`/tasks/user/${user.id}`);
      setTasks(Array.isArray(res.data) ? res.data : []);
    } catch {
      setTasks([]);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleDelete = async (id) => {
    await API.delete(`/tasks/delete/${id}`);
    loadTasks();
  };

  const handleUpdate = async () => {
    await API.put("/tasks/update", editTask);
    setEditTask(null);
    loadTasks();
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #667eea, #764ba2)",
      padding: "20px",
      fontFamily: "Segoe UI"
    }}>

      {/* 🔥 NAVBAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fff",
        padding: "15px 25px",
        borderRadius: "12px",
        marginBottom: "20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h2>🚀 My Tasks</h2>
        <button onClick={logout} style={{
          background: "#ff4d4d",
          color: "white",
          border: "none",
          padding: "8px 15px",
          borderRadius: "8px",
          cursor: "pointer"
        }}>
          Logout
        </button>
      </div>

      {/* ➕ ADD TASK */}
      <div style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}>
        <AddTask refresh={loadTasks} />
      </div>

      {/* ✏️ EDIT */}
      {editTask && (
        <div style={{
          background: "#fff",
          padding: "20px",
  
          display: "flex",
          gap: "15px",          // 🔥 THIS IS THE MAGIC
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "12px",
          marginBottom: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}>
          <h3>Edit Task</h3>

          <input value={editTask.title}
            onChange={(e)=>setEditTask({...editTask, title:e.target.value})}
          />

          <input value={editTask.description}
            onChange={(e)=>setEditTask({...editTask, description:e.target.value})}
          />

          <select value={editTask.status}
            onChange={(e)=>setEditTask({...editTask, status:e.target.value})}>
            <option>PENDING</option>
            <option>COMPLETED</option>
          </select>

          <select value={editTask.priority}
            onChange={(e)=>setEditTask({...editTask, priority:e.target.value})}>
            <option>LOW</option>
            <option>MEDIUM</option>
            <option>HIGH</option>
          </select>

          <input type="date" value={editTask.dueDate}
            onChange={(e)=>setEditTask({...editTask, dueDate:e.target.value})}
          />

          <br /><br />
          <button onClick={handleUpdate}>✅ Update</button>
        </div>
      )}

      {/* 📋 TASK CARDS */}
      {tasks.length > 0 ? (
        tasks.map(task => (
          <div key={task.id} style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
          }}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>

            <p><b>Status:</b> {task.status}</p>
            <p><b>Priority:</b> {task.priority}</p>
            <p><b>Due:</b> {task.dueDate}</p>

            <div style={{ marginTop: "10px" }}>
              <button onClick={()=>setEditTask(task)} style={{marginRight:"10px"}}>✏️ Edit</button>
              <button onClick={()=>handleDelete(task.id)}>❌ Delete</button>
            </div>
          </div>
        ))
      ) : (
        <p style={{textAlign:"center", color:"#fff"}}>No tasks yet</p>
      )}
    </div>
  );
}