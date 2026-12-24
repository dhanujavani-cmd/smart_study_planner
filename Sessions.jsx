import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { apiRequest } from '../services/api';
import SessionCard from '../components/SessionCard';

export default function Sessions(){
  const [sessions,setSessions]=useState([]);const [search,setSearch]=useState('');const [filter,setFilter]=useState('All');const [error,setError]=useState('');const [loading,setLoading]=useState(true);
  const load=useCallback(async()=>{try{const data=await apiRequest('/sessions');setSessions(data.sessions||[]);setError('');}catch(e){setError(e.message);}finally{setLoading(false);}},[]);
  useEffect(()=>{load();},[load]);
  async function status(id,next){await apiRequest(`/sessions/${id}/status`,{method:'PATCH',body:JSON.stringify({status:next})});await load();}
  async function remove(id){if(!window.confirm('Delete this study session?'))return;try{await apiRequest(`/sessions/${id}`,{method:'DELETE'});await load();}catch(e){setError(e.message);}}
  const visible=sessions.filter(s=>(filter==='All'||s.status===filter)&&`${s.subject} ${s.topic}`.toLowerCase().includes(search.toLowerCase()));
  return <div><div className="welcome-row"><div><span className="eyebrow">STAY ORGANIZED</span><h1>My study sessions</h1><p>All your learning plans, together in one place.</p></div><Link className="primary-btn" to="/sessions/new"><Plus size={18}/> Add session</Link></div>
    {error&&<div className="alert-error">{error}</div>}
    <section className="panel sessions-page-panel"><div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search subject or topic..."/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Pending</option><option>Completed</option></select></div>
      {loading?<p className="empty-state">Loading sessions...</p>:visible.length===0?<div className="empty-state"><b>No matching sessions</b><p>Try another search or add a new session.</p></div>:<div className="session-list">{visible.map(s=><SessionCard key={s._id} session={s} onStatus={status} onDelete={remove}/>)}</div>}
    </section>
  </div>;
}
