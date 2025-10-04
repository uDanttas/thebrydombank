import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ClientDashboard from './pages/client/Dashboard';
import MasterDashboard from './pages/master/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App(){
  return (
    <BrowserRouter>
      <nav className='topnav'>
        <Link to='/'>Home</Link>
        <Link to='/client'>Cliente</Link>
        <Link to='/master'>Mestre</Link>
        <Link to='/login'>Login</Link>
      </nav>
      <Routes>
        <Route path='/' element={<div style={{padding:20}}><h1>BryDom Bank</h1><p>Use o menu para navegar.</p></div>} />
        <Route path='/client' element={<ClientDashboard />} />
        <Route path='/master' element={<MasterDashboard />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}
