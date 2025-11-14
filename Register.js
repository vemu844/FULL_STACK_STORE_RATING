import { useState } from "react";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const submit = async () => {
    await API.post("/auth/register", form);
    alert("Registered");
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name" onChange={(e)=>setForm({...form, name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={(e)=>setForm({...form, password:e.target.value})}/>
      <select onChange={(e)=>setForm({...form, role:e.target.value})}>
        <option value="user">User</option>
        <option value="store_owner">Store Owner</option>
      </select>
      <button onClick={submit}>Register</button>
    </div>
  );
}
