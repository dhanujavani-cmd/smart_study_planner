import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock3, Plus, Target, TrendingUp } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';
import SessionCard from '../components/SessionCard';

function todayKey() { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export default function Dashboard() {
  const {user}=useAuth(); const [sessions,setSessions]=useState([]); const [error,setError]=useState(''); const [loading,setLoading]=useState(true);
  const load=useCallback(async()=>{try{const data=await apiRequest('/sessions/today');setSessions(data.sessions||[]);setError('');}catch(e){setError(e.message);}finally{setLoading(false);}},[]);
  useEffect(()=>{load();const timer=setInterval(load,30000);return()=>clearInterval(timer);},[load]);
  const completed=sessions.filter(s=>s.status==='Completed');
  const minutes=completed.reduce((sum,s)=>sum+Number(s.duration),0);
  const percent=sessions.length?Math.round(completed.length/sessions.length*100):0;
  const greeting=useMemo(()=>{const h=new Date().getHours();return h<12?'Good morning':h<18?'Good afternoon':'Good evening';},[]);
  async function status(id,status){await apiRequest(`/sessions/${id}/status`,{method:'PATCH',body:JSON.stringify({status})});await load();}
  async function remove(id){if(!window.confirm('Delete this study session?'))return;try{await apiRequest(`/sessions/${id}`,{method:'DELETE'});await load();}catch(e){setError(e.message);}}
  return <div>
    <div className="welcome-row"><div><span className="eyebrow">DASHBOARD · {new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}</span><h1>{greeting}, {user?.name?.split(' ')[0] || 'Student'}! <span>✦</span></h1><p>Every focused minute brings you closer to your goals.</p></div><Link className="primary-btn" to="/sessions/new"><Plus size={18}/> Add session</Link></div>
    {error&&<div className="alert-error">{error}</div>}
    <div className="stats-grid">
      <Stat icon={<BookOpen/>} label="Today's sessions" value={sessions.length} note="Planned for today"/>
      <Stat icon={<CheckCircle2/>} label="Completed" value={completed.length} note="Sessions finished"/>
      <Stat icon={<Clock3/>} label="Minutes studied" value={minutes} note="Today's learning time"/>
      <Stat icon={<Target/>} label="Daily progress" value={`${percent}%`} note="Of today's plan"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel today-panel"><div className="section-heading"><div><span className="eyebrow">YOUR SCHEDULE</span><h2>Today's sessions</h2></div><Link to="/sessions">View all <span>→</span></Link></div>
        {loading?<p className="empty-state">Loading your sessions...</p>:sessions.length===0?<div className="empty-state"><div className="empty-icon"><BookOpen/></div><b>No sessions planned for today</b><p>Make a little time for learning today.</p><Link to="/sessions/new" className="text-link">Plan a study session →</Link></div>:
          <div className="session-list">{sessions.map(s=><SessionCard key={s._id} session={s} onStatus={status} onDelete={remove}/>)}</div>}
      </section>
      <aside className="panel progress-panel"><div className="section-heading"><div><span className="eyebrow">DAILY SUMMARY</span><h2>Your progress</h2></div><TrendingUp size={20}/></div>
        <div className="progress-ring" style={{'--progress':`${percent*3.6}deg`}}><div><b>{percent}%</b><span>completed</span></div></div>
        <div className="progress-caption"><span><i className="dot done-dot"/>Completed</span><b>{completed.length}</b></div>
        <div className="progress-caption"><span><i className="dot pending-dot"/>Remaining</span><b>{sessions.length-completed.length}</b></div>
        <div className="progress-caption"><span><i className="dot time-dot"/>Minutes studied</span><b>{minutes} min</b></div>
        <div className="encouragement"><span>✦</span><p>{percent===100&&sessions.length?'Amazing work! You completed today's plan.':percent>0?'Great progress. Keep the momentum going!':'Start with one session. You can do it!'}</p></div>
      </aside>
    </div>
  </div>;
}
function Stat({icon,label,value,note}){return <div className="stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><span className="stat-trend"><TrendingUp size={14}/></span></div><b className="stat-value">{value}</b><span className="stat-label">{label}</span><small>{note}</small></div>}
