import React, { useState } from 'react';
import { api } from '../api/api';
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const handle = async ()=> {
    try {
      const res = await api.post('/auth/login',{email,password});
      localStorage.setItem('token', res.data.token);
      alert('Logado como '+res.data.user.name);
    }catch(e){ alert('Erro ao logar') }
  };
  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder='senha' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={handle}>Entrar</button>
    </div>
  );
}
