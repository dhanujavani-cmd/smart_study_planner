import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { apiRequest } from '../services/api';
import SessionFormFields from '../components/SessionFormFields';

const blank=()=>({subject:'',topic:'',studyDate:new Date().toLocaleDateString('en-CA'),duration:'45',reminderTime:'09:00',status:'Pending'});
export default function SessionForm(){
  const {id}=useParams();const navigate=useNavigate();const [values,setValues]=useState(blank);const [error,setError]=useState('');const [loading,setLoading]=useState(Boolean(id));const [saving,setSaving]=useState(false);
  useEffect(()=>{if(!id)return;let active=true;(async()=>{try{const data=await apiRequest(`/sessions/${id}`);if(active){const s=data.session;setValues({subject:s.subject,topic:s.topic,studyDate:new Date(s.studyDate).toLocaleDateString('en-CA'),duration:String(s.duration),reminderTime:s.reminderTime,status:s.status});}}catch(e){if(active)setError(e.message);}finally{if(active)setLoading(false);}})();return()=>{active=false;};},[id]);
  async function submit(e){e.preventDefault();setError('');if(Number(values.duration)<=0)return setError('Duration must be greater than zero.');setSaving(true);
    try{await apiRequest(id?`/sessions/${id}`:'/sessions',{method:id?'PUT':'POST',body:JSON.stringify({...values,duration:Number(values.duration)})});navigate('/sessions');}
    catch(e){setError(e.message);}finally{setSaving(false);}}
  if(loading)return <p>Loading session...</p>;
  return <div><Link to="/sessions" className="back-link"><ArrowLeft size={17}/> Back to sessions</Link><div className="form-page-wrap"><div className="form-intro"><span className="eyebrow">PLAN WITH PURPOSE</span><h1>{id?'Edit session':'Plan a study session'}</h1><p>Set aside time for what matters. You have got this.</p></div>
    <form className="panel session-form" onSubmit={submit}><div className="form-card-title"><span className="stat-icon"><Save size={19}/></span><div><b>Session details</b><small>Fill in the details of your study plan.</small></div></div>
      <SessionFormFields values={values} onChange={setValues}/>
      {error&&<p className="form-error">{error}</p>}
      <div className="form-footer"><Link className="secondary-btn" to="/sessions">Cancel</Link><button className="primary-btn" disabled={saving}><Save size={17}/>{saving?'Saving...':id?'Save changes':'Create session'}</button></div>
    </form></div></div>;
}
