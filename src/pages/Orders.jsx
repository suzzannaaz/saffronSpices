import { ReceiptText } from 'lucide-react';
import { useStore, money } from '../context/store';
import Navbar from '../components/Navbar';
import Empty from '../components/Empty';
const status = (o) => { const min=(Date.now()-o.date)/60000; return min<10?'Preparing':min<30?(o.mode==='pickup'?'Ready for pickup':'On the way'):(o.mode==='pickup'?'Picked up':'Delivered'); };
export default function Orders() {
  const { orders } = useStore();
  return <><Navbar title="My orders"/>{!orders.length ? <Empty icon={ReceiptText} title="No orders yet" text="Your demo orders will appear here."/> :
    orders.map(o=><article className="panel" key={o.id}><div className="row"><h3>{o.id}</h3><span className="status">{status(o)}</span></div>
      <small>{new Date(o.date).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}</small>
      <p>{o.items.map(i=>`${i.qty} × ${i.name}`).join(', ')}</p><strong>{money(o.total)}</strong></article>)}</>;
}
