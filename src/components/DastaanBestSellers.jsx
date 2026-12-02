import {useRef,useState} from 'react';
import {ArrowUpRight,Package} from 'lucide-react';
import {Link} from 'react-router-dom';
import {imageUrl} from '../lib/supabase';

const productsPerSlide=3;

export default function DastaanBestSellers({products=[],loading=false,error,retry}){
  const track=useRef(null);
  const [activeSlide,setActiveSlide]=useState(0);
  const slides=[];
  for(let index=0;index<products.length;index+=productsPerSlide){
    slides.push(products.slice(index,index+productsPerSlide));
  }

  function updateActiveSlide(){
    const element=track.current;
    if(element) setActiveSlide(Math.round(element.scrollLeft/element.clientWidth));
  }

  function showSlide(index){
    const element=track.current;
    if(!element)return;
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({left:element.clientWidth*index,behavior:reducedMotion?'auto':'smooth'});
  }

  return <section className="hood-section hood-best-sellers" id="best-sellers" aria-labelledby="best-sellers-title">
    <div className="hood-section__heading">
      <div>
        <p className="hood-kicker">Dastaan Crafts</p>
        <h2 id="best-sellers-title">Best <em>Sellers.</em></h2>
      </div>
      <Link to="/shop">Shop all <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link>
    </div>
    {loading?<p className="hood-section__empty" role="status">Loading the collection…</p>
      :error?<div className="hood-section__empty" role="alert"><p>We couldn’t load the collection.</p><button className="button outline" onClick={retry}>Try again</button></div>
      :slides.length?<><div className="dastaan-best-sellers__track" ref={track} onScroll={updateActiveSlide} aria-label="Best sellers">
        {slides.map((slide,index)=><div className="dastaan-best-sellers__slide" key={slide[0].id} aria-label={`Best seller group ${index+1}`}>
          {slide.map(product=>{
            const image=[...(product.product_images||[])].sort((a,b)=>a.position-b.position)[0];
            return <Link className="dastaan-best-sellers__item" to={`/product/${product.id}`} key={product.id} aria-label={`View ${product.name}`}>
              {image?<img src={imageUrl(image.path)} alt={image.alt||product.name} loading="lazy" decoding="async"/>:<Package size={38} aria-hidden="true"/>}
              <span>{product.categories?.name||product.name}</span>
            </Link>;
          })}
        </div>)}
      </div>{slides.length>1&&<div className="dastaan-best-sellers__pagination" aria-label="Best seller pages">
        {slides.map((_,index)=><button type="button" key={index} className={index===activeSlide?'is-active':''} aria-label={`Show best seller page ${index+1}`} aria-current={index===activeSlide?'true':undefined} onClick={()=>showSlide(index)}/>)}
      </div>}</>
      :<div className="hood-section__empty"><Package size={27}/><p>Collection on the way.</p></div>}
  </section>;
}
