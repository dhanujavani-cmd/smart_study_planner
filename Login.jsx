import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, LockKeyhole, Mail } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [values,setValues] = useState({email:'',password:''});
  const [error,setError] = useState(''); const [loading,setLoading] = useState(false);
  const { login } = useAuth(); const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault(); setError('');
    if (!values.email.trim() || !values.password) return setError('Please enter your email and password.');
    setLoading(true);
    try { const data = await apiRequest('/auth/login',{method:'POST',body:JSON.stringify(values)}); login(data); navigate('/dashboard'); }
    catch(err) { setError(err.message); } finally { setLoading(false); }
  }
  return <AuthPage title="Welcome back" subtitle="Pick up where your learning journey left off.">
    <form onSubmit={submit} className="auth-form">
      <label className="field">Email address<div className="input-icon"><Mail size={17}/><input type="email" value={values.email} onChange={e=>setValues({...values,email:e.target.value})} placeholder="you@example.com" required/></div></label>
      <label className="field">Password<div className="input-icon"><LockKeyhole size={17}/><input type="password" value={values.password} onChange={e=>setValues({...values,password:e.target.value})} placeholder="Enter your password" required/></div></label>
      {error && <p className="form-error">{error}</p>}
      <button className="primary-btn wide" disabled={loading}>{loading?'Signing in...':'Sign in'}</button>
    </form>
    <p className="auth-switch">New to StudyFlow? <Link to="/register">Create an account</Link></p>
  </AuthPage>;
}
function AuthPage({title,subtitle,children}) {
  return <div className="auth-page"><div className="auth-art"><div className="auth-brand"><BookOpen size={24}/> StudyFlow</div><div className="art-copy"><span className="eyebrow light">MAKE EVERY SESSION COUNT</span><h1>Small steps.<br/>Big progress.</h1><p>Plan with purpose, stay consistent, and make your goals happen one study session at a time.</p><div className="art-orbit"><div className="orbit-card"><span>Today's focus</span><b>Learn something new</b><div className="fake-progress"><i/></div><small>Progress starts with you ✦</small></div></div></div></div>
    <div className="auth-panel"><div className="auth-mobile-brand"><BookOpen/> StudyFlow</div><div className="auth-box"><div className="auth-icon"><BookOpen size={23}/></div><h2>{title}</h2><p className="muted">{subtitle}</p>{children}</div><p className="auth-footer">© 2026 StudyFlow · Your personal learning space</p></div></div>;
}
