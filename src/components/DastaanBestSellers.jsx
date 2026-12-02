import PerformanceImage from './PerformanceImage';
import {useEffect,useState} from 'react';
import {ArrowUpRight,Package} from 'lucide-react';
import {Link} from 'react-router-dom';
import {imageUrl} from '../lib/supabase';

const productsPerSlide=3;

export default function DastaanBestSellers({products=[],loading=false,error,retry}){
  const [activeSlide,setActiveSlide]=useState(0);
  const slides=[];
  const items=products.slice(0,10);
  for(let index=0;index<items.length;index+=productsPerSlide){
    slides.push(items.slice(index,index+productsPerSlide));
  }
  const currentSlideIndex=Math.min(activeSlide,slides.length-1);

  useEffect(()=>{if(slides.length)setActiveSlide(current=>Math.min(current,slides.length-1));},[slides.length]);

  const showSlide=index=>setActiveSlide(index);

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
      :slides.length?<><div className="dastaan-best-sellers__track" aria-label="Best sellers">
        <div className="dastaan-best-sellers__slide" key={slides[currentSlideIndex][0].id} aria-label={`Best seller group ${currentSlideIndex+1}`}>
          {slides[currentSlideIndex].map(product=>{
            const image=[...(product.product_images||[])].sort((a,b)=>a.position-b.position)[0];
            return <Link className="dastaan-best-sellers__item" to={`/product/${product.id}`} key={product.id} aria-label={`View ${product.name}`}>
              {image?<PerformanceImage src={imageUrl(image.path)} alt={image.alt||product.name} sizes="(max-width: 760px) 75vw, 28vw" loading="lazy" decoding="async"/>:<Package size={38} aria-hidden="true"/>}
              <span>{product.categories?.name||product.name}</span>
            </Link>;
          })}
        </div>
      </div>{slides.length>1&&<div className="dastaan-best-sellers__pagination" aria-label="Best seller pages">
        {slides.map((_,index)=><button type="button" key={index} className={index===activeSlide?'is-active':''} aria-label={`Show best seller page ${index+1}`} aria-current={index===activeSlide?'true':undefined} onClick={()=>showSlide(index)}/>)}
      </div>}</>
      :<div className="hood-section__empty"><Package size={27}/><p>Collection on the way.</p></div>}
  </section>;
}
