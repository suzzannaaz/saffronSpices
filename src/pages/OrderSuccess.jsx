import { Link, Navigate, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore, money } from '../context/store';
export default function OrderSuccess() {
  const { id } = useParams(), order = useStore().orders.find(o=>o.id===id);
  if (!order) return <Navigate to="/" replace/>;
  return <div className="empty success"><span className="check"><Check size={56}/></span><h2>Order placed</h2><p>Order {order.id}</p>
    <p><b>{order.mode==='pickup'?'Ready for pickup in 20–25 minutes':'Arriving in 35–45 minutes'}</b></p>
    <div className="panel">{order.items.map((i,n)=><p className="row" key={n}><span>{i.qty} × {i.name}</span><span>{money(i.amount)}</span></p>)}<p className="row"><b>Total, {order.payment}</b><b>{money(order.total)}</b></p></div>
    <Link className="btn" to="/">Back to home</Link></div>;
}
