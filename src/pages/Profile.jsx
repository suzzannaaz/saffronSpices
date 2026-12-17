import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/store';
import Navbar from '../components/Navbar';
const fields = [['name','Name','text'],['phone','Phone number','tel'],['email','Email','email'],['address','Address','text']];
export default function Profile() {
  const { profile, setProfile, notify } = useStore();
  const [draft,setDraft] = useState(null);
  const save = (e) => { e.preventDefault(); setProfile(draft); setDraft(null); notify('Profile saved'); };
  return <><Navbar title="Profile"/><div className="avatar">{profile.name[0]}</div>
    {draft ? <form onSubmit={save}>{fields.map(([k,l,t])=><label className="field" key={k}>{l}<input type={t} required value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/></label>)}
      <button className="btn block">Save profile</button><button type="button" className="btn block ghost" onClick={()=>setDraft(null)}>Cancel</button></form>
    : <><div className="panel">{fields.map(([k,l])=><p key={k}><small>{l}</small><br/>{profile[k]}</p>)}</div>
      <button className="btn block" onClick={()=>setDraft(profile)}>Edit profile</button><Link className="btn block ghost" to="/offers">View offers</Link></>}</>;
}
