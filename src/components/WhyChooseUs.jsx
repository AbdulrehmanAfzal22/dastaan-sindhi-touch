import {ArrowUpRight,Scissors,Layers,Heart} from 'lucide-react';
import {Link} from 'react-router-dom';

const waveWidth=1440;
const waveHeight=64;
const halfWaveWidth=360;
// Close above the viewport so every translated stripe overlaps the one above it.
const wavePath='M0 18Q180 2 360 18T720 18 1080 18 1440 18V-26H0Z';
const ribbonLayers=[
  [26,'#d1a664'],
  [25,'#88172c'],
  [23,'#1b2b46'],
  [3,'#88172c'],
  [1,'#d1a664'],
];

function AjrakMotifs({count,scale,className}){
  return <g className={className}>
    {Array.from({length:count},(_,index)=>{
      const x=(index+.5)*waveWidth/count;
      const segment=Math.floor(x/halfWaveWidth);
      const progress=x/halfWaveWidth-segment;
      // The same quadratic curve as the ribbon, plus half its thickness.
      const y=31+(segment%2===0?-32:32)*progress*(1-progress);
      return <g key={index} transform={`translate(${x} ${y}) scale(${scale} 1)`}>
        {index%2===0?<>
          <path d="M0-8 11 0 0 8-11 0Z" fill="#88172c" stroke="#faf2e5" strokeWidth="1.25"/>
          <path d="M0-4.5 6 0 0 4.5-6 0Z" fill="#1b2b46" stroke="#d1a664"/>
          <path d="M0-1.75 2.25 0 0 1.75-2.25 0Z" fill="#faf2e5"/>
        </>:<>
          <path d="M0-6 2-2 7 0 2 2 0 6-2 2-7 0-2-2Z" fill="#faf2e5"/>
          <path d="M0-2.25 2.5 0 0 2.25-2.5 0Z" fill="#88172c"/>
        </>}
      </g>;
    })}
  </g>;
}

function AjrakWave({edge}){
  return <svg className={`hood-why__wave hood-why__wave--${edge}`} viewBox={`0 0 ${waveWidth} ${waveHeight}`} preserveAspectRatio="none" aria-hidden="true">
    <g transform={edge==='bottom'?`translate(0 ${waveHeight}) scale(1 -1)`:undefined}>
      {ribbonLayers.map(([offset,fill])=><path key={offset} d={wavePath} transform={`translate(0 ${offset})`} fill={fill}/>)}
      <path d={wavePath}/>
      <AjrakMotifs count={48} scale={1} className="hood-why__motifs--wide"/>
      <AjrakMotifs count={18} scale={2.6} className="hood-why__motifs--narrow"/>
    </g>
  </svg>;
}

export default function WhyChooseUs(){
  return <section className="hood-why" aria-labelledby="hood-why-title">
    <AjrakWave edge="top"/>
    <div className="hood-why__inner">
      <p className="hood-kicker">The Dastaan Crafts collection</p>
      <h2 id="hood-why-title">Stories in every <em>detail.</em></h2>
      <span className="hood-why__stroke" aria-hidden="true"/>
      <p className="hood-why__intro">Sustainability, heritage and empowerment — thoughtfully brought together.</p>
      <div className="hood-why__details">
        <span><Scissors size={19}/> Considered details</span>
        <span><Layers size={19}/> Easy to style</span>
        <span><Heart size={19}/> Made to be treasured</span>
      </div>
      <Link to="/about" className="hood-why__link">About Dastaan Crafts <ArrowUpRight size={16}/></Link>
    </div>
    <AjrakWave edge="bottom"/>
  </section>;
}
