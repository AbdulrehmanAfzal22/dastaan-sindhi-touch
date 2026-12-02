import {lazy,Suspense} from 'react';
import {Navigate,Route,Routes} from 'react-router-dom';
import StoreLayout from '../layouts/StoreLayout';
import Home from '../pages/Home';
const Shop=lazy(()=>import('../pages/Shop'));
const Cart=lazy(()=>import('../pages/Cart'));
const Wishlist=lazy(()=>import('../pages/Wishlist'));
const Product=lazy(()=>import('../pages/Product'));
const NotFound=lazy(()=>import('../pages/NotFound'));
const StoreInfo=lazy(()=>import('../pages/StoreInfo'));
const Collections=lazy(()=>import('../pages/Collections'));
const CategoryProducts=lazy(()=>import('../pages/CategoryProducts'));

export default function AppRoutes({location}){
  return <Routes location={location}>
    <Route element={<StoreLayout/>}>
      <Route index element={<Home/>}/>
      <Route path="shop" element={<Suspense fallback={<div className="route-loading" role="status">Loading shop…</div>}><Shop/></Suspense>}/>
      <Route path="search" element={<Suspense fallback={<div className="route-loading" role="status">Loading shop…</div>}><Shop/></Suspense>}/>
      <Route path="collections" element={<Navigate to="/#categories" replace/>}/>
      <Route path="collections/:category" element={<Suspense fallback={<div className="route-loading" role="status">Loading collection…</div>}><StoreInfo kind="collection"/></Suspense>}/>
      <Route path="accessories" element={<Suspense fallback={<div className="route-loading" role="status">Loading collection…</div>}><Collections isAccessory/></Suspense>}/>
      <Route path="accessories/:category" element={<Suspense fallback={<div className="route-loading" role="status">Loading collection…</div>}><CategoryProducts section="accessories"/></Suspense>}/>
      <Route path="product/:id" element={<Suspense fallback={<div className="route-loading" role="status">Loading product…</div>}><Product/></Suspense>}/>
      <Route path="about" element={<Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}><StoreInfo kind="about"/></Suspense>}/>
      <Route path="contact" element={<Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}><StoreInfo kind="contact"/></Suspense>}/>
      <Route path="faq" element={<Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}><StoreInfo kind="faq"/></Suspense>}/>
      <Route path="size-guide" element={<Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}><StoreInfo kind="size-guide"/></Suspense>}/>
      <Route path="cart" element={<Suspense fallback={<div className="route-loading" role="status">Loading cart…</div>}><Cart/></Suspense>}/>
      <Route path="wishlist" element={<Suspense fallback={<div className="route-loading" role="status">Loading wishlist…</div>}><Wishlist/></Suspense>}/>
      <Route path="checkout" element={<Suspense fallback={<div className="route-loading" role="status">Loading checkout…</div>}><StoreInfo kind="checkout"/></Suspense>}/>
      <Route path="*" element={<Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}><NotFound/></Suspense>}/>
    </Route>
  </Routes>;
}
