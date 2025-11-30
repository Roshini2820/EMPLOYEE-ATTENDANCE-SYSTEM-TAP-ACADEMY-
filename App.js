import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:5000";


export default function App() {
  const [name, setName] = useState("");
  const [logged, setLogged] = useState(false);
  const [history, setHistory] = useState([]);

  const login = () => {
    if (name.trim() === "") {
      alert("Enter your name");
      return;
    }
    setLogged(true);
  };

  const checkIn = async () => {
    const res = await axios.post(API + "/checkin", { name });
    alert(res.data.message || "Checked in successfully");
  };

  const checkOut = async () => {
    const res = await axios.post(API + "/checkout", { name });
    alert(res.data.message || "Checked out successfully");
  };

  const loadHistory = async () => {
    const res = await axios.get(API + "/history/" + name);
    setHistory(res.data);
  };

  if (!logged)
    return (
      <div style={{ padding: 20 }}>
        <h2>Login</h2>
        <input
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={login} style={{ marginLeft: 10 }}>
          Login
        </button>
      </div>
    );

  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome, {name}</h2>

      <button onClick={checkIn}>Check In</button>
      <button onClick={checkOut} style={{ marginLeft: 10 }}>
        Check Out
      </button>
      <button onClick={loadHistory} style={{ marginLeft: 10 }}>
        Load History
      </button>

      <h3 style={{ marginTop: 20 }}>Your Attendance History</h3>

      {history.length === 0 && <p>No records yet</p>}

      {history.map((item) => (
        <p key={item._id}>
          {item.date} — In: {item.checkIn || "-"} — Out:{" "}
          {item.checkOut || "-"}
        </p>
      ))}
    </div>
  );
}
