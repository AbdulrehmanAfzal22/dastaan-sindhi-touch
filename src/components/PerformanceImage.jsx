import imageMetadata from '../lib/imageMetadata.json';

function getResponsiveSources(src,metadata){
  if(metadata){
    return [...metadata.widths,metadata.width]
      .sort((a,b)=>a-b)
      .map(candidate=>`${candidate===metadata.width?src:src.replace(/\.webp(?:[?#].*)?$/i,`-${candidate}w.webp`)} ${candidate}w`)
      .join(', ');
  }
  if(typeof src!=='string')return undefined;
  const imageUrl=new URL(src,window.location.href);
  if(imageUrl.hostname!=='images.pexels.com')return undefined;
  return [320,480,640,960,1200]
    .map(width=>{
      const candidate=new URL(imageUrl);
      candidate.searchParams.set('w',String(width));
      candidate.searchParams.set('fm','webp');
      return `${candidate.href} ${width}w`;
    })
    .join(', ');
}

function getAssetMetadata(src){
  if(typeof src!=='string')return null;
  const path=src.split(/[?#]/,1)[0];
  return imageMetadata[path]||null;
}

export default function PerformanceImage({src,priority=false,sizes,width,height,srcSet,loading,decoding,fetchPriority,...props}){
  const metadata=getAssetMetadata(src);
  const responsiveSources=getResponsiveSources(src,metadata);

  return <img
    {...props}
    src={src}
    srcSet={srcSet||responsiveSources}
    sizes={sizes||(responsiveSources?'(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 25vw':undefined)}
    width={width||metadata?.width||800}
    height={height||metadata?.height||1000}
    loading={priority?'eager':'lazy'}
    decoding="async"
    fetchPriority={priority?'high':fetchPriority}
  />;
}
