import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronLeft } from 'lucide-react';
import { useStore } from '../context/store';
export default function Navbar({ title }) {
  const { count } = useStore(), navigate = useNavigate();
  return <header className="navbar">
    {title ? <><button className="icon-btn" aria-label="Back" onClick={()=>window.history.state?.idx ? navigate(-1) : navigate('/')}><ChevronLeft/></button><h1>{title}</h1></>
      : <Link to="/" className="brand"><span>S&amp;S</span><h1>Saffron &amp; Spice</h1></Link>}
    <Link to="/cart" className="icon-btn" aria-label={`Cart, ${count} items`}><ShoppingBag/>{count>0 && <b key={count}>{count}</b>}</Link>
  </header>;
}
