import data from '../data/uploadedCatalogue.json' with {type:'json'};
import {CATEGORIES} from '../config/hoodStore.js';

export const uploadedProducts=data.products;
export const uploadedCategories=CATEGORIES.map((category,display_order)=>({
  ...category,id:category.slug,description:category.tag,display_order,is_accessory:category.is_accessory||false,is_active:true,
}));
const earringPrices=[285000,320000,275000,365000,310000,395000,290000,340000,415000,275000,355000,430000,300000,375000,450000,325000,390000];
const earringSizes=[['S','M','L'],['M','L','XL'],['S','M'],['L','XL'],['S','M','L'],['M','L'],['S','M','XL'],['L','XL'],['S','L'],['M','L','XL'],['S','M'],['M','L','XL'],['S','M','L'],['L','XL'],['S','M','XL'],['S','M','L'],['M','L','XL']];
const earringNames=[
  ...Array.from({length:15},(_,index)=>`Textile Statement Earrings ${String(index+1).padStart(2,'0')}`),
  'Royal Blue Gold-Detail Textile Earrings',
  'Black and Beige Embroidered Jhumka Earrings',
];
const earringProducts=earringNames.map((name,index)=>{
  const number=String(index+1).padStart(2,'0');
  const id=`dastaan-earring-${number}`;
  const imagePath=`/assets/catalog/earrings/earring-${number}.webp`;
  return {
    id,
    name,
    description:'Patterned statement earrings with traditional drop details.',
    status:'published',
    category_id:'earrings',
    categories:{id:'earrings',slug:'earrings',name:'Earrings',is_accessory:true,is_active:true},
    created_at:'2026-12-01T00:00:00+00:00',
    featured:false,
    best_seller:index<4||index>=15,
    price_cents:earringPrices[index],
    enquiry_only:false,
    product_images:[{id:`${id}-front`,path:imagePath,alt:index===15?'Pair of royal blue textile earrings with gold bead trim.':index===16?'Pair of black and beige embroidered jhumka earrings with silver-tone details.':`Pair of patterned statement earrings, design ${index+1}.`,position:0}],
    product_variants:earringSizes[index].map(size=>({
      id:`${id}-${size.toLowerCase()}`,
      size,
      active:true,
    })),
  };
});
uploadedProducts.push(...earringProducts);
const necklaceDetails=[
  {name:'Heritage Textile and Shell Statement Necklace',price_cents:465000,description:'A bold textile cord necklace with heritage-inspired metal medallions and shell details.',alt:'Black cord necklace with colorful textile panels, metal medallions and shell charms.'},
  {name:'Blue Beaded Embroidered Pendant Necklace',price_cents:395000,description:'A blue beaded necklace finished with a vibrant embroidered medallion and tassel.',alt:'Blue beaded necklace with a bright embroidered round pendant and multicolor tassel.'},
  {name:'Embroidered Medallion Silver-Tone Necklace',price_cents:425000,description:'A textile embroidered pendant necklace with intricate silver-tone bead details.',alt:'Silver-tone chain necklace with a red and green embroidered medallion pendant.'},
  {name:'Printed Textile Cord Necklace',price_cents:355000,description:'A patterned textile cord necklace with decorative metalwork and shell accents.',alt:'Black cord necklace with printed textile sections, metal medallions and shell charms.'},
];
uploadedProducts.push(...necklaceDetails.map((necklace,index)=>{
  const id=`dastaan-necklace-${String(index+1).padStart(2,'0')}`;
  return {
    id,
    ...necklace,
    status:'published',
    category_id:'necklaces',
    categories:{id:'necklaces',slug:'necklaces',name:'Necklaces',is_accessory:true,is_active:true},
    created_at:'2026-12-01T00:00:00+00:00',
    featured:false,
    enquiry_only:false,
    product_images:[{id:`${id}-front`,path:`/assets/catalog/necklaces/necklace-${String(index+1).padStart(2,'0')}.webp`,alt:necklace.alt,position:0}],
    product_variants:[{id:`${id}-one-size`,size:'One Size',active:true}],
  };
}));
export function filterUploadedProducts(products,{admin=false,categoryId=null,isAccessory=null}={}){
  return products.filter(product=>
    (admin||product.status==='published')&&
    (admin||Boolean(product.categories?.is_accessory))&&
    (!categoryId||product.category_id===categoryId||product.categories?.slug===categoryId)&&
    (isAccessory===null||Boolean(product.categories?.is_accessory)===isAccessory)
  );
}
