import { useState } from "react";
import axios from "axios";

export default function Booking() {
  const [data, setData] = useState({
    service: "",
    date: "",
    time: ""
  });

  const book = async () => {
    await axios.post("http://localhost:5000/api/booking/book", data);
    alert("Booked!");
  };

  return (
    <div>
      <h2>Book Appointment</h2>
      <input placeholder="Service" onChange={e => setData({...data, service: e.target.value})} />
      <input type="date" onChange={e => setData({...data, date: e.target.value})} />
      <input type="time" onChange={e => setData({...data, time: e.target.value})} />
      <button onClick={book}>Book</button>
    </div>
  );
}
