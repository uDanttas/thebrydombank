import React, { useState } from 'react';
import { api } from '../api/api';
export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const handle = async ()=> {
    try {
      await api.post('/auth/register',{name,email,password});
      alert('Registrado com sucesso!');
    }catch(e){ alert('Erro ao registrar') }
  };
  return (
    <div style={{padding:20}}>
      <h2>Register</h2>
      <input placeholder='nome' value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder='senha' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={handle}>Criar conta</button>
    </div>
  );
}
