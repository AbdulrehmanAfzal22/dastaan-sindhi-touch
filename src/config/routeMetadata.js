const publicRouteMetadata=[
  [/^\/faq(?:s)?$/,'FAQs','Ordering, customisation, delivery and exchanges at Dastaan Crafts.'],
  [/^\/size-guide$/,'Size Guide','How to measure and choose your Dastaan Crafts size.'],
  [/^\/returns$/,'Returns and Exchanges','Support for damaged or incorrect products and customised items.'],
  [/^\/customise$/,'Customise Your Own','Explore abayas from Dastaan Crafts.'],
  [/^\/contact$/,'Contact Us','Contact Dastaan Crafts through WhatsApp and Instagram.'],
  [/^\/$/,'Crafted with heritage','Discover the latest Dastaan Crafts collection.'],
  [/^\/shop$/,'The collection','Explore considered pieces from Dastaan Crafts.'],
  [/^\/search$/,'Search','Search the Dastaan Crafts collection.'],
  [/^\/collections(\/|$)/,'Collections','Explore collections from Dastaan Crafts.'],
  [/^\/accessories(\/|$)/,'Accessories','Explore accessories from Dastaan Crafts.'],
  [/^\/product\//,'Product','Discover a considered piece from Dastaan Crafts.'],
  [/^\/about$/,'Our perspective','The point of view behind Dastaan Crafts.'],
  [/^\/register$/,'Create an account','Create your Dastaan Crafts account.'],
  [/^\/reset-password$/,'Choose a new password','Reset your Dastaan Crafts account password.'],
  [/^\/login$/,'Sign in','Access your Dastaan Crafts account.'],
  [/^\/auth$/,'Sign in','Access your Dastaan Crafts account.'],
  [/^\/cart$/,'Shopping bag','Review the pieces in your Dastaan Crafts bag.'],
  [/^\/checkout$/,'Checkout','Complete your Dastaan Crafts order.'],
  [/^\/order-confirmation\//,'Order confirmation','Review your Dastaan Crafts order confirmation.'],
  [/^\/orders$/,'Order history','Review your Dastaan Crafts orders.'],
  [/^\/wishlist$/,'Wishlist','Your saved Dastaan Crafts pieces.'],
  [/^\/account$/,'My account','Manage your Dastaan Crafts account.'],
  [/^\/support$/,'Support','Contact Dastaan Crafts customer support.'],
  [/^\/contact-support$/,'Contact Support','Contact Dastaan Crafts customer support.'],
];

const privateRoute=/^\/(login|register|reset-password|auth|cart|checkout|order-confirmation|orders|wishlist|account|support)(\/|$)/;

export function getStoreRouteMetadata(pathname,search=''){
  const params=new URLSearchParams(search);
  const mode=params.get('mode');
  let route=publicRouteMetadata.find(([pattern])=>pattern.test(pathname));
  if((pathname==='/reset-password'||pathname==='/login'||pathname==='/auth')&&mode==='forgot')route=[null,'Reset your password','Request a password reset for your Dastaan Crafts account.'];
  if((pathname==='/login'||pathname==='/auth')&&mode==='signup')route=[null,'Create an account','Create your Dastaan Crafts account.'];
  return {
    title:route?.[1]||'Page not found',
    description:route?.[2]||'The page may have moved, or the address may be incomplete.',
    noindex:!route||privateRoute.test(pathname),
  };
}