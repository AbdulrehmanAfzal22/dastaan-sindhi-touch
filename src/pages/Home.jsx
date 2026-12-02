import {lazy,Suspense,useEffect,useRef,useState} from 'react';
import {useProducts} from '../hooks/useProducts';
import LuxuryHero from '../components/LuxuryHero';
import WhyChooseUs from '../components/WhyChooseUs';
import LuxuryNewsletter from '../components/LuxuryNewsletter';
import {ShopByCategory,HomeProductSection,CustomerReviews} from '../components/HoodHomeSections';
import DastaanBestSellers from '../components/DastaanBestSellers';
import DastaanScrollStory from '../components/DastaanScrollStory';
const InstagramPostEmbeds=lazy(()=>import('../components/InstagramPostEmbeds'));

function InstagramSkeleton(){
  return <section className="hood-section hood-instagram-embeds instagram-skeleton" aria-label="Instagram posts" role="status">
    <div className="hood-section__heading">
      <div><span className="instagram-skeleton__line instagram-skeleton__line--title"/><span className="instagram-skeleton__line instagram-skeleton__line--copy"/></div>
    </div>
    <div className="hood-instagram-embeds__grid" aria-hidden="true">
      {[0,1,2].map(item=><article key={item}><span className="instagram-skeleton__card"/></article>)}
    </div>
  </section>;
}

function DeferredInstagram(){
  const sectionRef=useRef(null);
  const [shouldLoad,setShouldLoad]=useState(false);

  useEffect(()=>{
    const section=sectionRef.current;
    if(!section)return undefined;
    if(!('IntersectionObserver' in window)){setShouldLoad(true);return undefined;}
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setShouldLoad(true);observer.disconnect();}
    },{rootMargin:'100px 0px'});
    observer.observe(section);
    return()=>observer.disconnect();
  },[]);

  return <div ref={sectionRef}>{shouldLoad?<Suspense fallback={<InstagramSkeleton/>}><InstagramPostEmbeds/></Suspense>:<InstagramSkeleton/>}</div>;
}

export default function Home(){
  const query=useProducts();
  const products=query.data||[];
  const shared={loading:query.loading&&!query.data,error:query.error,retry:query.refresh};
  const newest=[...products].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  const bestSellers=products.filter(product=>product.best_seller);
  const featured=products.filter(product=>product.featured);
  const storyProducts=products;

  return <>
    <LuxuryHero/>
    <ShopByCategory products={products}/>
    {featured.length>0&&<HomeProductSection id="featured" title={<>Featured <em>Pieces.</em></>} eyebrow="The collection" products={featured} {...shared}/>}
    <DastaanBestSellers products={bestSellers} loading={shared.loading} error={shared.error} retry={shared.retry}/>
    <DastaanScrollStory products={storyProducts}/>
    <WhyChooseUs/>
    <HomeProductSection id="new-arrivals" title={<>New <em>Arrivals.</em></>} products={newest} {...shared} emptyText="Product photos and details are coming soon."/>
    {products.length>0&&<CustomerReviews/>}
    <DeferredInstagram/>
    <LuxuryNewsletter/>
  </>;
}
