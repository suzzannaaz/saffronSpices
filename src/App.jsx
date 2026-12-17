import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import BottomNavigation from './components/BottomNavigation';
import Toast from './components/Toast';
import FoodDetails from './components/FoodDetails';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Offers from './pages/Offers';
export default function App() {
  const { pathname } = useLocation();
  return <div className="phone">
    <main className="page" key={pathname}><Routes>
      <Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu/>}/><Route path="/food/:id" element={<FoodDetails/>}/>
      <Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/success/:id" element={<OrderSuccess/>}/>
      <Route path="/orders" element={<Orders/>}/><Route path="/favorites" element={<Favorites/>}/><Route path="/profile" element={<Profile/>}/>
      <Route path="/offers" element={<Offers/>}/><Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes></main>
    <Toast/><BottomNavigation/>
  </div>;
}
