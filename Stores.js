import { useEffect, useState } from "react";
import API from "../api";

export default function Stores() {
  const [stores, setStores] = useState([]);

  useEffect(()=>{
    API.get("/stores").then(res => setStores(res.data));
  }, []);

  return (
    <div>
      <h2>Stores</h2>
      {stores.map(s => (
        <div key={s.id}>{s.name} - {s.location}</div>
      ))}
    </div>
  );
}