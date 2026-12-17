import { Minus, Plus, Trash2 } from 'lucide-react';
import { useStore, money } from '../context/store';
import Img from './Img';
export const Stepper = ({qty,onChange}) => <div className="stepper"><button aria-label="Decrease" onClick={()=>onChange(qty-1)}><Minus size={15}/></button><b>{qty}</b><button aria-label="Increase" onClick={()=>onChange(qty+1)}><Plus size={15}/></button></div>;
export default function CartItem({ item }) {
  const { setQty } = useStore();
  return <article className="cart-item"><Img src={item.food.image} alt={item.food.name}/>
    <div><h3>{item.food.name}</h3><small>{[item.spice,...item.extras].filter(Boolean).join(', ')}</small>
      <div className="row"><strong>{money(item.unit*item.qty)}</strong><Stepper qty={item.qty} onChange={q=>setQty(item.key,q)}/></div></div>
    <button className="remove" aria-label={`Remove ${item.food.name}`} onClick={()=>setQty(item.key,0)}><Trash2 size={16}/></button>
  </article>;
}
