import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });

  const login = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", data);
    alert("Welcome " + res.data.name);
  };

  return (
    <div>
      <h2>SalonX Login</h2>
      <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})} />
      <input placeholder="Password" onChange={e => setData({...data, password: e.target.value})} />
      <button onClick={login}>Login</button>
    </div>
  );
}
