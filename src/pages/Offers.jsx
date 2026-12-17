import { coupons } from '../data/menu';
import Navbar from '../components/Navbar';
import OfferBanner from '../components/OfferBanner';
export default function Offers() {
  return <><Navbar title="Offers"/>{Object.keys(coupons).map(c=><OfferBanner key={c} code={c}/>)}</>;
}
