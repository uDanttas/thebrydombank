import React, { useEffect, useState } from 'react';
import { api } from '../../api/api';
export default function ClientDashboard(){
  const [user,setUser]=useState(null);
  const [bots,setBots]=useState([]);
  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) return;
    api.get('/client/me',{headers:{Authorization:'Bearer '+token}}).then(r=>setUser(r.data)).catch(()=>{});
    api.get('/client/bots',{headers:{Authorization:'Bearer '+token}}).then(r=>setBots(r.data)).catch(()=>{});
  },[]);
  return (
    <div style={{padding:20}}>
      <h2>Dashboard do Cliente</h2>
      {user ? <div><p>Olá {user.name}</p><p>Saldo: R${user.balance?.toFixed(2)}</p></div> : <p>Faça login</p>}
      <h3>Seus Bots</h3>
      {bots.map(b=> <div key={b._id}><b>{b.name}</b> - Lucro total: R${b.totalProfit?.toFixed(2)}</div>)}
    </div>
  );
}
