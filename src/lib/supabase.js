import { createClient } from '@supabase/supabase-js';
import {readAuthRedirect} from './authCallback.mjs';
// Capture recovery type/returnTo before the SDK consumes the URL fragment.
export const initialAuthRedirect=typeof window==='undefined'?null:readAuthRedirect(window.location.href);
export const supabaseUrl='https://hols-preview.invalid';
export const supabasePublishableKey='local-preview';
export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  {global:{fetch:async()=>new Response(JSON.stringify({message:'This feature needs a connected store.'}),{status:503})},auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}
);
export const imageUrl = path => path ? path.startsWith('/assets/')?path:null : null;
export const categoryImageUrl = path => path ? imageUrl(path) : null;
export function unwrap({data,error}) { if(error) throw error; return data; }
export {money} from './money';
