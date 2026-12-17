import { Link } from 'react-router-dom';
import { foods } from '../data/menu';
import Img from './Img';
export default function CategoryCard({ name }) {
  return <Link className="category" to={`/menu?cat=${encodeURIComponent(name)}`}><Img src={foods.find(f=>f.category===name).image} alt=""/>{name}</Link>;
}
