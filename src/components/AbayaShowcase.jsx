import PerformanceImage from './PerformanceImage';
import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Pause,Play} from 'lucide-react';
import {CATEGORIES} from '../config/hoodStore';
import {imageUrl} from '../lib/supabase';
import ProductPrice from './ProductPrice';

function AbayaCard({product,duplicate=false}){
  const photo=product.product_images[0];
  const colour=product.product_variants[0];
  return <Link className="hood-colour-card" to={`/product/${product.id}`} aria-hidden={duplicate||undefined} tabIndex={duplicate?-1:undefined}>
    <div>
      <PerformanceImage src={imageUrl(photo.path)} alt="" loading="lazy" decoding="async"/>
      <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={15}/></span>
    </div>
    <h3><i style={{backgroundColor:colour.color_hex}} aria-hidden="true"/>{product.name}</h3>
    <p><ProductPrice product={product}/></p>
  </Link>;
}

export default function AbayaShowcase({products}){
  const section=useRef(null);
  const [visible,setVisible]=useState(false);
  const [paused,setPaused]=useState(false);

  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(section.current);
    return ()=>observer.disconnect();
  },[]);

  return <section ref={section} className={`hood-section hood-colour-section hood-colour-section--animated abaya-showcase ${visible?'is-visible':''} ${paused?'is-paused':''}`} aria-labelledby="abaya-showcase-title">
    <div className="hood-section__heading">
      <h2 id="abaya-showcase-title">Abayas, <em>your way.</em></h2>
      <div className="hood-colour-section__tools">
        <button type="button" className="hood-animation-toggle" onClick={()=>setPaused(!paused)} aria-label={paused?'Play abaya rows':'Pause abaya rows'}>
          {paused?<Play size={14}/>:<Pause size={14}/>}<span>{paused?'Play':'Pause'}</span>
        </button>
        <Link to="/shop">Shop abayas <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={15}/></span></Link>
      </div>
    </div>
    <div className="hood-colour-marquee">
      {CATEGORIES.map(({slug,name},index)=>{
        const row=products.filter(product=>product.category_id===slug);
        if(!row.length)return null;
        const loop=Array.from({length:Math.max(9,row.length)},(_,item)=>row[item%row.length]);
        return <div key={slug} className={`hood-colour-lane hood-colour-lane--${index+1}`} role="group" aria-label={name}>
          <div className="hood-colour-track">
            <div className="hood-colour-group">{loop.map((product,item)=><AbayaCard key={item} product={product} duplicate={item>=row.length}/>)}</div>
            <div className="hood-colour-group" aria-hidden="true">{loop.map((product,item)=><AbayaCard key={item} product={product} duplicate/>)}</div>
          </div>
        </div>;
      })}
    </div>
  </section>;
}
