import {ChevronDown} from 'lucide-react';

export default function ProductAccordion({product}){
  const sections=[
    {title:'Description',content:product.description||'Product details will be shared soon.'},
    {title:'Materials',content:product.materials||product.ingredients||'Fabric composition to be confirmed.'},
    {title:'Shipping',content:'Delivery details will be confirmed at launch.'},
    {title:'Care instructions',content:product.care||'Care instructions to be confirmed.'},
  ];

  return <section className="product-accordion" aria-label="Product details">{sections.map((section,index)=><details key={section.title} open={index===0}><summary><span>{section.title}</span><ChevronDown size={17}/></summary><p>{section.content}</p></details>)}</section>;
}