import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useStore, money } from '../context/store';
import Navbar from '../components/Navbar';
import PriceSummary from '../components/PriceSummary';
export default function Checkout() {
  const { cart, profile, totals, placeOrder } = useStore(), navigate = useNavigate();
  const [f,setF] = useState({name:profile.name==='Guest Customer'?'':profile.name, phone:profile.phone, address:profile.address, mode:'delivery', payment:'Cash on Delivery'});
  const [errors,setErrors] = useState({}), [busy,setBusy] = useState(false);
  if (!cart.length) return <Navigate to="/cart" replace/>;
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length<2) x.name='Enter your name.';
    if (!/^[6-9]\d{9}$/.test(f.phone.trim())) x.phone='Enter a 10-digit mobile number.';
    if (f.mode==='delivery' && f.address.trim().length<8) x.address='Enter your full delivery address.';
    setErrors(x);
    if (Object.keys(x).length) return;
    setBusy(true);
    navigate(`/success/${placeOrder(f)}`, {replace:true});
  };
  const field = (key,label,props) => <label className="field">{label}<input value={f[key]} onChange={e=>setF({...f,[key]:e.target.value})} {...props}/>{errors[key] && <span className="error">{errors[key]}</span>}</label>;
  const choice = (key,value,label) => <button type="button" className={f[key]===value?'active':''} onClick={()=>setF({...f,[key]:value})}>{label}</button>;
  return <><Navbar title="Checkout"/><form onSubmit={submit} noValidate>
    <div className="chips">{choice('mode','delivery','Delivery')}{choice('mode','pickup','Pickup')}</div>
    {field('name','Name')}{field('phone','Phone number',{inputMode:'numeric',maxLength:10})}{f.mode==='delivery' && field('address','Delivery address')}
    <h3>Payment (demo only)</h3><div className="chips">{choice('payment','Cash on Delivery','Cash on Delivery')}{choice('payment','UPI','UPI')}</div>
    <h3>Order summary</h3><div className="panel">{cart.map(i=><p className="row" key={i.key}><span>{i.qty} × {i.food.name}</span><span>{money(i.unit*i.qty)}</span></p>)}</div>
    <PriceSummary {...totals(f.mode)}/>
    <button className="btn block" disabled={busy}>Place order · {money(totals(f.mode).total)}</button>
  </form></>;
}
