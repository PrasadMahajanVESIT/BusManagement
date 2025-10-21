import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Buses from './pages/Buses';
import AddBus from './pages/AddBus';
import Passengers from './pages/Passengers';
import AddPassenger from './pages/AddPassenger';

export default function App() {
  return (
    <div>
      <nav style={{ padding: 10 }}>
        <Link to="/buses" style={{ marginRight: 10 }}>Buses</Link>
        <Link to="/passengers">Passengers</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Buses />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/add-bus" element={<AddBus />} />
        <Route path="/passengers" element={<Passengers />} />
        <Route path="/add-passenger" element={<AddPassenger />} />
      </Routes>
    </div>
  );
}
