import { useState } from "react";
import API from "../api";

export default function RateStore() {
  const [storeId, setStoreId] = useState("");
  const [rating, setRating] = useState("");

  const submit = async () => {
    await API.post(`/ratings/${storeId}`, { rating });
    alert("Rating submitted");
  };

  return (
    <div>
      <h2>Rate Store</h2>
      <input placeholder="Store ID" onChange={(e)=>setStoreId(e.target.value)}/>
      <input placeholder="Rating (1-5)" onChange={(e)=>setRating(e.target.value)}/>
      <button onClick={submit}>Submit</button>
    </div>
  );
}