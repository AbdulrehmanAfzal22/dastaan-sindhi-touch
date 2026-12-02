import PerformanceImage from './PerformanceImage';
import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Instagram} from 'lucide-react';
import '../styles/instagram-embeds.css';

const posts=[
  {id:'Dda4ZOjgnYy',image:'/assets/instagram/Dda4ZOjgnYy.webp'},
  {id:'DbGJ_-0ghy0',image:'/assets/instagram/DbGJ_-0ghy0.webp'},
  {id:'DaMrXciAn0Y',image:'/assets/instagram/DaMrXciAn0Y.webp'},
  {id:'DaJrIrJgm-w',image:'/assets/instagram/DaJrIrJgm-w.webp'},
  {id:'DZfAZHylVFo',image:'/assets/instagram/DZfAZHylVFo.webp'},
  {id:'DYJVvvpAtns',image:'/assets/instagram/DYJVvvpAtns.webp'},
].map(post=>({...post,url:`https://www.instagram.com/p/${post.id}/`}));

export default function InstagramPostEmbeds(){
  const track=useRef(null);
  const [edges,setEdges]=useState({start:true,end:false});

  function updateEdges(){
    const element=track.current;
    if(!element)return;
    setEdges({
      start:element.scrollLeft<3,
      end:element.scrollLeft+element.clientWidth>=element.scrollWidth-3,
    });
  }

  useEffect(()=>{
    const element=track.current;
    if(!element)return undefined;
    const observer=new ResizeObserver(updateEdges);
    observer.observe(element);
    updateEdges();
    return()=>observer.disconnect();
  },[]);

  function move(direction){
    const element=track.current;
    const first=element?.firstElementChild;
    if(!element||!first)return;
    const gap=parseFloat(getComputedStyle(element).columnGap)||0;
    element.scrollTo({left:element.scrollLeft+direction*(first.getBoundingClientRect().width+gap),behavior:'instant'});
  }

  return <section className="hood-section hood-instagram-embeds" aria-labelledby="hood-instagram-title">
    <div className="hood-section__heading hood-instagram-embeds__heading">
      <div>
        <h2 id="hood-instagram-title">From our <em>Instagram.</em></h2>
        <p>Jewellery, colours and moments from Dastaan Crafts.</p>
      </div>
      <div className="hood-instagram-embeds__tools">
        <a href={posts[0].url} target="_blank" rel="noopener noreferrer">View posts <ArrowUpRight size={14} aria-hidden="true"/></a>
        <div className="hood-instagram-controls" aria-label="Instagram carousel controls">
          <button type="button" onClick={()=>move(-1)} disabled={edges.start} aria-label="Previous Instagram posts"><ArrowLeft size={18}/></button>
          <button type="button" onClick={()=>move(1)} disabled={edges.end} aria-label="Next Instagram posts"><ArrowRight size={18}/></button>
        </div>
      </div>
    </div>
    <div className="hood-instagram-embeds__grid" ref={track} onScroll={updateEdges} role="region" aria-label="Instagram posts" tabIndex={0}>
      {posts.map(({id,url,image},index)=><article key={id}>
        <a className="hols-instagram-media" href={url} target="_blank" rel="noopener noreferrer" aria-label={`View Instagram post ${index+1}`}>
          <PerformanceImage src={image} alt={`Instagram post ${index+1} from @dastaancrafts`} loading={index<3?'eager':'lazy'} decoding="async"/>
          <span className="hols-instagram-profile"><Instagram size={16} aria-hidden="true"/><span><strong>@dastaancrafts</strong><small>Jewellery &amp; accessories</small></span></span>
          <span className="hols-instagram-open" aria-hidden="true"><Instagram size={18}/></span>
        </a>
        <footer>
          <span><Instagram size={15} aria-hidden="true"/> Instagram</span>
          <a href={url} target="_blank" rel="noopener noreferrer">View post <ArrowUpRight size={14} aria-hidden="true"/></a>
        </footer>
      </article>)}
    </div>
  </section>;
}
