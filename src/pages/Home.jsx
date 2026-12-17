import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { foods, categories, heroImage } from '../data/menu';
import { useStore } from '../context/store';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import FoodCard from '../components/FoodCard';
import OfferBanner from '../components/OfferBanner';
import Img from '../components/Img';
const Rail = ({title,tag}) => <section><div className="row"><h2>{title}</h2><Link to="/menu">See all</Link></div><div className="rail">{foods.filter(f=>f.tag===tag).map(f=><FoodCard key={f.id} food={f}/>)}</div></section>;
export default function Home() {
  const [q,setQ] = useState(''), navigate = useNavigate(), { profile } = useStore();
  return <><Navbar/>
    <Link to="/profile" className="location"><MapPin size={16}/>Deliver to {profile.address}</Link>
    <form onSubmit={e=>{e.preventDefault();navigate(`/menu?q=${encodeURIComponent(q)}`)}}><SearchBar value={q} onChange={setQ}/></form>
    <div className="hero"><Img src={heroImage} alt="Saffron & Spice dining room"/><div><h2>Welcome to a Malabar feast</h2><p>20% off with SPICE20</p><Link className="btn gold" to="/menu?cat=Biriyani">Order biryani</Link></div></div>
    <section><div className="row"><h2>Categories</h2></div><div className="rail">{categories.map(c=><CategoryCard key={c} name={c}/>)}</div></section>
    <section><div className="row"><h2>Special offers</h2><Link to="/offers">All offers</Link></div><OfferBanner code="WELCOME50"/></section>
    <Rail title="Popular dishes" tag="popular"/><Rail title="Bestsellers" tag="best"/><Rail title="Recommended for you" tag="chef"/>
  </>;
}
