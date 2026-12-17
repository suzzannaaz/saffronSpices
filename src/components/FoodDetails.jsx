import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { foods, addOnsFor } from '../data/menu';
import { useStore, money } from '../context/store';
import Navbar from './Navbar';
import { Diet } from './FoodCard';
import { Stepper } from './CartItem';
import Img from './Img';
export default function FoodDetails() {
  const { id } = useParams(), food = foods.find(f=>f.id===+id);
  const { add, favs, toggleFav } = useStore();
  const [qty,setQty] = useState(1), [picked,setPicked] = useState([]), [spice,setSpice] = useState('Medium');
  if (!food) return <Navigate to="/menu" replace/>;
  const spicy = !['Desserts','Beverages'].includes(food.category), options = addOnsFor(food);
  const extras = options.filter(a=>picked.includes(a.name));
  const price = (food.price + extras.reduce((s,a)=>s+a.price,0))*qty;
  return <><Navbar title="Dish details"/>
    <Img className="detail-photo" src={food.image} alt={food.name}/>
    <section className="detail">
      <div className="row"><span className="rating"><Diet veg={food.veg}/><Star size={15}/>{food.rating}</span>
        <button className={`icon-btn ${favs.includes(food.id)?'on':''}`} aria-label="Favorite" onClick={()=>toggleFav(food.id)}><Heart/></button></div>
      <h2>{food.name}</h2><p>{food.desc}</p><strong className="price">{money(food.price)}</strong>
      {spicy && <><h3>Spice level</h3><div className="chips">{['Mild','Medium','Spicy'].map(s=><button key={s} className={spice===s?'active':''} onClick={()=>setSpice(s)}>{s}</button>)}</div></>}
      {options.length>0 && <><h3>Add-ons</h3>{options.map(a=><label className="option" key={a.name}><input type="checkbox" checked={picked.includes(a.name)} onChange={()=>setPicked(p=>p.includes(a.name)?p.filter(x=>x!==a.name):[...p,a.name])}/>{a.name}<span>+{money(a.price)}</span></label>)}</>}
      <div className="row buy"><Stepper qty={qty} onChange={q=>setQty(Math.max(1,q))}/><button className="btn" onClick={()=>add(food,qty,extras,spicy?spice:'')}>Add to cart · {money(price)}</button></div>
    </section></>;
}
