import {useProducts} from '../hooks/useProducts';
import LuxuryHero from '../components/LuxuryHero';
import WhyChooseUs from '../components/WhyChooseUs';
import LuxuryNewsletter from '../components/LuxuryNewsletter';
import {ShopByCategory,HomeProductSection,CustomerReviews} from '../components/HoodHomeSections';
import DastaanBestSellers from '../components/DastaanBestSellers';
import DastaanScrollStory from '../components/DastaanScrollStory';
import InstagramPostEmbeds from '../components/InstagramPostEmbeds';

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
    <InstagramPostEmbeds/>
    <LuxuryNewsletter/>
  </>;
}
