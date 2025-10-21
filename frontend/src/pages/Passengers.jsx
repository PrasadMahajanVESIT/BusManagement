import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { Link } from 'react-router-dom';

export default function Passengers() {
  const [list, setList] = useState([]);

  useEffect(() => {
    API.get('/passengers')
      .then(res => setList(res.data))
      .catch(err => { console.error(err); alert('Could not fetch passengers'); });
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete passenger?')) return;
    try {
      await API.delete(`/passengers/${id}`);
      setList(list.filter(p => p.pID !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Passengers</h2>
      <Link to="/add-passenger">Add Passenger</Link>
      <table border="1" cellPadding="8" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>pID</th><th>Name</th><th>Phone</th><th>Src</th><th>Dest</th><th>Seat</th><th>Bus</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map(p => (
            <tr key={p.pID}>
              <td>{p.pID}</td>
              <td>{p.pName}</td>
              <td>{p.pPhone}</td>
              <td>{p.pSrc}</td>
              <td>{p.pDest}</td>
              <td>{p.pSeatNum}</td>
              <td>{p.bNum}</td>
              <td><button onClick={() => handleDelete(p.pID)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
