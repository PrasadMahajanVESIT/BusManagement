import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function AddPassenger() {
  const [form, setForm] = useState({
    pID: '', pName:'', pAddress:'', pAge:'', pAadhaar:'', pSrc:'', pDest:'', pSeatNum:'', pPhone:'', bNum:''
  });
  const nav = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/passengers', {
        pID: parseInt(form.pID),
        pName: form.pName,
        pAddress: form.pAddress,
        pAge: parseInt(form.pAge),
        pAadhaar: form.pAadhaar,
        pSrc: form.pSrc,
        pDest: form.pDest,
        pSeatNum: parseInt(form.pSeatNum),
        pPhone: form.pPhone,
        bNum: parseInt(form.bNum)
      });
      nav('/passengers');
    } catch (err) {
      console.error(err);
      alert('Error: ' + err?.response?.data?.error || err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Passenger</h2>
      <form onSubmit={handleSubmit}>
        <div><label>pID: <input name="pID" value={form.pID} onChange={handleChange} required/></label></div>
        <div><label>Name: <input name="pName" value={form.pName} onChange={handleChange} required/></label></div>
        <div><label>Phone: <input name="pPhone" value={form.pPhone} onChange={handleChange} required/></label></div>
        <div><label>Src: <input name="pSrc" value={form.pSrc} onChange={handleChange} /></label></div>
        <div><label>Dest: <input name="pDest" value={form.pDest} onChange={handleChange} /></label></div>
        <div><label>Seat #: <input name="pSeatNum" value={form.pSeatNum} onChange={handleChange} /></label></div>
        <div><label>Bus #: <input name="bNum" value={form.bNum} onChange={handleChange} /></label></div>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
