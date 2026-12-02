import {Link,Navigate,useParams} from 'react-router-dom';
import {ABOUT_TEXT} from '../config/hoodStore';

const content={
  about:['About Dastaan Crafts',ABOUT_TEXT],
  contact:['Contact','Store contact details will be available when the shop opens.'],
  faq:['Frequently asked questions','This preview lets you browse the collection and try the shopping bag and wishlist.'],
  'size-guide':['Size guide','Measurements will be added to each product once sizing is confirmed.'],
  checkout:['Checkout preview','Your selections are saved in your bag. Checkout will open when the store launches.'],
};

export default function StoreInfo({kind}){
  const {category}=useParams();
  if(kind==='collection')return <Navigate to={`/shop?category=${encodeURIComponent(category)}`} replace/>;
  const [title,description]=content[kind];
  return <section className="page hood-info">
    <h1>{title}</h1>
    <p className="lead">{description}</p>
    <Link className="button outline" to={kind==='checkout'?'/cart':'/shop'}>{kind==='checkout'?'Back to your bag':'Browse the collection'}</Link>
  </section>;
}
