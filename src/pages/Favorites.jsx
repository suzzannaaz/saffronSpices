import { Heart } from 'lucide-react';
import { foods } from '../data/menu';
import { useStore } from '../context/store';
import Navbar from '../components/Navbar';
import FoodCard from '../components/FoodCard';
import Empty from '../components/Empty';
export default function Favorites() {
  const { favs } = useStore(), list = foods.filter(f=>favs.includes(f.id));
  return <><Navbar title="Favorites"/>{list.length ? <div className="list">{list.map(f=><FoodCard key={f.id} food={f}/>)}</div> : <Empty icon={Heart} title="No favorites yet" text="Tap the heart on a dish to save it."/>}</>;
}
