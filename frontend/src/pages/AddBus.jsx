import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function AddBus() {
  const [form, setForm] = useState({
    bNum: '', bCapacity: '', bArrTime: '', bDepTime: '',
    bType: '', bStatus: '', bsNum: '', cID: ''
  });
  const nav = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/buses', {
        bNum: parseInt(form.bNum),
        bCapacity: parseInt(form.bCapacity),
        bArrTime: form.bArrTime || null,
        bDepTime: form.bDepTime || null,
        bType: form.bType,
        bStatus: form.bStatus,
        bsNum: form.bsNum ? parseInt(form.bsNum) : null,
        cID: form.cID ? parseInt(form.cID) : null
      });
      nav('/buses');
    } catch (err) {
      console.error(err);
      alert('Error creating bus: ' + err?.response?.data?.error || err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Bus</h2>
      <form onSubmit={handleSubmit}>
        <div><label>bNum: <input name="bNum" value={form.bNum} onChange={handleChange} required /></label></div>
        <div><label>Capacity: <input name="bCapacity" value={form.bCapacity} onChange={handleChange} required /></label></div>
        <div><label>ArrTime: <input type="time" name="bArrTime" value={form.bArrTime} onChange={handleChange} /></label></div>
        <div><label>DepTime: <input type="time" name="bDepTime" value={form.bDepTime} onChange={handleChange} /></label></div>
        <div><label>Type: <input name="bType" value={form.bType} onChange={handleChange} /></label></div>
        <div><label>Status: <input name="bStatus" value={form.bStatus} onChange={handleChange} /></label></div>
        <div><label>Station ID (bsNum): <input name="bsNum" value={form.bsNum} onChange={handleChange} /></label></div>
        <div><label>City ID (cID): <input name="cID" value={form.cID} onChange={handleChange} /></label></div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
