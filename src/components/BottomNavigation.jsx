import { NavLink } from 'react-router-dom';
import { House, UtensilsCrossed, Heart, ReceiptText, User } from 'lucide-react';
const tabs = [['/','Home',House],['/menu','Menu',UtensilsCrossed],['/favorites','Favorites',Heart],['/orders','Orders',ReceiptText],['/profile','Profile',User]];
export default function BottomNavigation() {
  return <nav className="bottom-nav">{tabs.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==='/'}><Icon size={21}/>{label}</NavLink>)}</nav>;
}
