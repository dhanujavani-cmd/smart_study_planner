import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { BookOpen, UserRound, Mail, LockKeyhole } from 'lucide-react';

export default function Register() {
  const [values,setValues]=useState({name:'',email:'',password:''});
  const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
  const {login}=useAuth(); const navigate=useNavigate();
  async function submit(e) {
    e.preventDefault(); setError('');
    if(values.name.trim().length<2) return setError('Name must contain at least 2 characters.');
    if(values.password.length<6) return setError('Password must be at least 6 characters.');
    setLoading(true);
    try { const data=await apiRequest('/auth/register',{method:'POST',body:JSON.stringify(values)}); login(data); navigate('/dashboard'); }
    catch(err){setError(err.message);} finally{setLoading(false);}
  }
  return <div className="auth-page"><div className="auth-art"><div className="auth-brand"><BookOpen size={24}/> StudyFlow</div><div className="art-copy"><span className="eyebrow light">YOUR GOALS, YOUR PACE</span><h1>Build a habit<br/>of learning.</h1><p>Create a plan that works for you. Track your progress and celebrate every small win.</p><div className="art-orbit"><div className="orbit-card"><span>One day at a time</span><b>Your future self will thank you.</b><div className="fake-progress"><i/></div><small>Start your journey today ✦</small></div></div></div></div>
    <div className="auth-panel"><div className="auth-mobile-brand"><BookOpen/> StudyFlow</div><div className="auth-box"><div className="auth-icon"><UserRound size={23}/></div><h2>Create your account</h2><p className="muted">A little planning goes a long way.</p>
      <form onSubmit={submit} className="auth-form">
        <label className="field">Full name<div className="input-icon"><UserRound size={17}/><input value={values.name} onChange={e=>setValues({...values,name:e.target.value})} placeholder="Your name" required minLength="2"/></div></label>
        <label className="field">Email address<div className="input-icon"><Mail size={17}/><input type="email" value={values.email} onChange={e=>setValues({...values,email:e.target.value})} placeholder="you@example.com" required/></div></label>
        <label className="field">Password<div className="input-icon"><LockKeyhole size={17}/><input type="password" value={values.password} onChange={e=>setValues({...values,password:e.target.value})} placeholder="At least 6 characters" required minLength="6"/></div></label>
        {error&&<p className="form-error">{error}</p>}
        <button className="primary-btn wide" disabled={loading}>{loading?'Creating account...':'Create account'}</button>
      </form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </div><p className="auth-footer">© 2026 StudyFlow · Your personal learning space</p></div></div>;
}
