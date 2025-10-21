import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { Link } from 'react-router-dom';

export default function Buses() {
  const [buses, setBuses] = useState([]);

  const fetchBuses = async () => {
    try {
      const res = await API.get('/buses');
      setBuses(res.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching buses');
    }
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  const handleDelete = async (bNum) => {
    if (!confirm('Delete this bus?')) return;
    try {
      await API.delete(`/buses/${bNum}`);
      setBuses(buses.filter(b => b.bNum !== bNum));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Buses</h2>
      <Link to="/add-bus">Add Bus</Link>
      <table border="1" cellPadding="8" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>bNum</th><th>Capacity</th><th>Type</th><th>Status</th><th>Station</th><th>City</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {buses.map(bus => (
            <tr key={bus.bNum}>
              <td>{bus.bNum}</td>
              <td>{bus.bCapacity}</td>
              <td>{bus.bType}</td>
              <td>{bus.bStatus}</td>
              <td>{bus.bsNum}</td>
              <td>{bus.cID}</td>
              <td>
                <button onClick={() => handleDelete(bus.bNum)}>Delete</button>
                {/* Add Edit link if desired */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
