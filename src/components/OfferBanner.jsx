import { useNavigate } from 'react-router-dom';
import { coupons } from '../data/menu';
import { useStore } from '../context/store';
export default function OfferBanner({ code }) {
  const { applyCoupon, notify } = useStore(), navigate = useNavigate(), c = coupons[code];
  const use = () => { const error = applyCoupon(code); if (error) { notify(error); navigate('/menu'); } else navigate('/cart'); };
  return <div className="offer"><div><h3>{c.title}</h3><p>Code <b>{code}</b> on orders above ₹{c.min}</p></div><button onClick={use}>Use code</button></div>;
}
