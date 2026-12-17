import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { useStore, money } from '../context/store';
import Img from './Img';
export const Diet = ({veg}) => <i className={`diet ${veg?'veg':'non'}`} title={veg?'Vegetarian':'Non-vegetarian'}/>;
export const tags = { best:'Bestseller', popular:'Popular', chef:"Chef’s pick" };
export default function FoodCard({ food }) {
  const { add, favs, toggleFav } = useStore(), fav = favs.includes(food.id);
  return <article className="food-card">
    <Link to={`/food/${food.id}`} className="food-photo"><Img src={food.image} alt={food.name}/>{food.tag && <span className="tag">{tags[food.tag]}</span>}</Link>
    <button className={`fav ${fav?'on':''}`} aria-label={`Favorite ${food.name}`} aria-pressed={fav} onClick={()=>toggleFav(food.id)}><Heart size={17}/></button>
    <div className="food-info">
      <div className="row"><Diet veg={food.veg}/><span className="rating"><Star size={13}/>{food.rating}</span></div>
      <Link to={`/food/${food.id}`}><h3>{food.name}</h3></Link>
      <p>{food.desc}</p>
      <div className="row"><strong>{money(food.price)}</strong><button className="add" onClick={()=>add(food,1,[],['Desserts','Beverages'].includes(food.category)?'':'Medium')}><Plus size={16}/>Add</button></div>
    </div>
  </article>;
}
