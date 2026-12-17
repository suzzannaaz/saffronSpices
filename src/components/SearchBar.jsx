import { Search, X } from 'lucide-react';
export default function SearchBar({ value, onChange }) {
  return <label className="search"><Search size={18}/><input value={value} onChange={e=>onChange(e.target.value)} placeholder="Search biryani, pizza, dessert" aria-label="Search food"/>
    {value && <button type="button" aria-label="Clear search" onClick={()=>onChange('')}><X size={16}/></button>}</label>;
}
