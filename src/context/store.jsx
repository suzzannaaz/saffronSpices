import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { coupons, foods } from '../data/menu';
const Ctx = createContext();
export const useStore = () => useContext(Ctx);
export const money = (n) => `₹${n.toLocaleString('en-IN')}`;

function useSaved(key, initial) {
  const [value, set] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, set];
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useSaved('ss-cart', []);
  const [favs, setFavs] = useSaved('ss-favs', []);
  const [orders, setOrders] = useSaved('ss-orders', []);
  const [code, setCode] = useSaved('ss-coupon', '');
  const [profile, setProfile] = useSaved('ss-profile', { name:'Guest Customer', phone:'9876543210', email:'guest@example.com', address:'12 Lake View Road, Kochi' });
  const [toast, setToast] = useState('');
  const timer = useRef();
  const notify = (msg) => { setToast(msg); clearTimeout(timer.current); timer.current = setTimeout(()=>setToast(''), 2200); };

  const add = (food, qty=1, extras=[], spice='') => {
    const key = [food.id, spice, ...extras.map(e=>e.name)].join('|');
    const unit = food.price + extras.reduce((s,e)=>s+e.price,0);
    setCart(c => c.some(i=>i.key===key) ? c.map(i=>i.key===key?{...i,qty:i.qty+qty}:i)
      : [...c, {key,id:food.id,qty,unit,spice,extras:extras.map(e=>e.name)}]);
    notify(`${food.name} added to cart`);
  };
  const setQty = (key, qty) => setCart(c => qty<1 ? c.filter(i=>i.key!==key) : c.map(i=>i.key===key?{...i,qty}:i));
  const toggleFav = (id) => { notify(favs.includes(id)?'Removed from favorites':'Saved to favorites'); setFavs(f => f.includes(id)?f.filter(x=>x!==id):[...f,id]); };

  const lines = cart.map(i => ({ ...i, food: foods.find(f=>f.id===i.id) })).filter(i=>i.food);
  const count = lines.reduce((s,i)=>s+i.qty,0);
  const subtotal = lines.reduce((s,i)=>s+i.unit*i.qty,0);
  const coupon = coupons[code] && subtotal >= coupons[code].min ? coupons[code] : null;
  const totals = (mode='delivery') => {
    const delivery = mode==='pickup' || coupon?.freeDelivery || !subtotal ? 0 : 40;
    const discount = coupon ? coupon.off(subtotal) : 0;
    return { subtotal, delivery, discount, total: subtotal+delivery-discount };
  };
  const applyCoupon = (input) => {
    const k = input.trim().toUpperCase(), c = coupons[k];
    if (!c) return 'That code is not valid. Try SPICE20.';
    if (subtotal < c.min) return `Add ${money(c.min-subtotal)} more to use ${k}.`;
    setCode(k); notify(`${k} applied`); return '';
  };
  const placeOrder = (details) => {
    const order = { id:`SS-${Date.now().toString().slice(-6)}`, date:Date.now(), ...details, ...totals(details.mode),
      items: lines.map(i=>({name:i.food.name, qty:i.qty, amount:i.unit*i.qty, note:[i.spice,...i.extras].filter(Boolean).join(', ')})) };
    setOrders(o=>[order,...o]); setCart([]); setCode('');
    return order.id;
  };

  return <Ctx.Provider value={{cart:lines,count,add,setQty,favs,toggleFav,orders,placeOrder,code:coupon?code:'',applyCoupon,removeCoupon:()=>setCode(''),totals,profile,setProfile,toast,notify}}>{children}</Ctx.Provider>;
}
