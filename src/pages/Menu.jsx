import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { foods, categories } from '../data/menu';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import FoodCard from '../components/FoodCard';
export default function Menu() {
  const [params,setParams] = useSearchParams(), [sort,setSort] = useState('');
  const cat = params.get('cat') || 'All', q = params.get('q') || '';
  const update = (key,value) => { const p = new URLSearchParams(params); value ? p.set(key,value) : p.delete(key); setParams(p,{replace:true}); };
  const list = foods.filter(f=>(cat==='All'||f.category===cat) && `${f.name} ${f.desc} ${f.category}`.toLowerCase().includes(q.trim().toLowerCase()));
  if (sort) list.sort((a,b)=>sort==='low'?a.price-b.price:b.price-a.price);
  return <><Navbar title="Our menu"/><SearchBar value={q} onChange={v=>update('q',v)}/>
    <div className="chips scroll">{['All',...categories].map(c=><button key={c} className={cat===c?'active':''} onClick={()=>update('cat',c==='All'?'':c)}>{c}</button>)}</div>
    <div className="row"><span>{list.length} dishes</span><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort by price"><option value="">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
    <div className="list">{list.map(f=><FoodCard key={f.id} food={f}/>)}</div>
    {!list.length && <div className="empty"><SearchX size={48}/><h2>No dishes found</h2><button className="btn" onClick={()=>setParams({},{replace:true})}>Clear filters</button></div>}
  </>;
}
