import React, { useEffect, useState } from 'react';
import { api } from '../../api/api';
export default function MasterDashboard(){
  const [clients,setClients]=useState([]);
  const [bots,setBots]=useState([]);
  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) return;
    api.get('/master/clients',{headers:{Authorization:'Bearer '+token}}).then(r=>setClients(r.data)).catch(()=>{});
    api.get('/master/bots',{headers:{Authorization:'Bearer '+token}}).then(r=>setBots(r.data)).catch(()=>{});
  },[]);
  return (
    <div style={{padding:20}}>
      <h2>Dashboard Mestre</h2>
      <h3>Clientes</h3>
      {clients.map(c=> <div key={c._id}>{c.name} ({c.email}) - Saldo: R${c.balance?.toFixed(2)}</div>)}
      <h3>Bots</h3>
      {bots.map(b=> <div key={b._id}>{b.name} - Owner: {b.owner?.name || b.owner} - Meta: R${b.dailyGoal}</div>)}
    </div>
  );
}
