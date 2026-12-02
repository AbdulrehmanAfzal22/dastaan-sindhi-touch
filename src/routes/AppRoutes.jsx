import {Navigate,Route,Routes} from 'react-router-dom';
import StoreLayout from '../layouts/StoreLayout';
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import Cart from '../pages/Cart';
import Wishlist from '../pages/Wishlist';
import Product from '../pages/Product';
import NotFound from '../pages/NotFound';
import StoreInfo from '../pages/StoreInfo';
import Collections from '../pages/Collections';
import CategoryProducts from '../pages/CategoryProducts';

export default function AppRoutes({location}){
  return <Routes location={location}>
    <Route element={<StoreLayout/>}>
      <Route index element={<Home/>}/>
      <Route path="shop" element={<Shop/>}/>
      <Route path="search" element={<Shop/>}/>
      <Route path="collections" element={<Navigate to="/#categories" replace/>}/>
      <Route path="collections/:category" element={<StoreInfo kind="collection"/>}/>
      <Route path="accessories" element={<Collections isAccessory/>}/>
      <Route path="accessories/:category" element={<CategoryProducts section="accessories"/>}/>
      <Route path="product/:id" element={<Product/>}/>
      <Route path="about" element={<StoreInfo kind="about"/>}/>
      <Route path="contact" element={<StoreInfo kind="contact"/>}/>
      <Route path="faq" element={<StoreInfo kind="faq"/>}/>
      <Route path="size-guide" element={<StoreInfo kind="size-guide"/>}/>
      <Route path="cart" element={<Cart/>}/>
      <Route path="wishlist" element={<Wishlist/>}/>
      <Route path="checkout" element={<StoreInfo kind="checkout"/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Route>
  </Routes>;
}
