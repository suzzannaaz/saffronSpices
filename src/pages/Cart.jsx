import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../context/store';
import Navbar from '../components/Navbar';
import CartItem from '../components/CartItem';
import PriceSummary from '../components/PriceSummary';
import Empty from '../components/Empty';
export default function Cart() {
  const { cart, totals, code, applyCoupon, removeCoupon } = useStore();
  const [input,setInput] = useState(''), [error,setError] = useState('');
  return <><Navbar title="Your cart"/>{!cart.length ? <Empty icon={ShoppingBag} title="Your cart is empty" text="Add a dish and it will show up here."/> : <>
    {cart.map(i=><CartItem key={i.key} item={i}/>)}
    <form className="coupon" onSubmit={e=>{e.preventDefault();setError(applyCoupon(input))}}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Coupon code, try SPICE20" aria-label="Coupon code"/><button className="btn">Apply</button></form>
    {error && <p className="error">{error}</p>}
    {code && <p className="row applied">{code} applied<button onClick={removeCoupon}>Remove</button></p>}
    <PriceSummary {...totals()}/>
    <Link className="btn block" to="/checkout">Proceed to checkout</Link></>}
  </>;
}
