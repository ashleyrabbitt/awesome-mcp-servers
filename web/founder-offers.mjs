// Read only these public landing pages. No request parameters, cookies or referral data are forwarded.
const products=['founder-templates','founder-toolkit'];
export function createOfferCheck(fetcher=fetch,now=Date.now){
 let expires=0,pending;
 async function check(product){
   try{
     const r=await fetcher('https://waymaker.cx/growth-kits/'+product,{
       signal:AbortSignal.timeout(4500),redirect:'error',credentials:'omit',
       headers:{Accept:'text/html','User-Agent':'AI-Superpower-Launch-Availability/1.0'}
     });
     if(r.status!==200||!r.headers.get('content-type')?.includes('text/html'))return false;
     const html=await r.text();
     return html.includes(`<input type="hidden" name="product" value="${product}">`)
       &&html.includes('Continue to secure checkout');
   }catch{return false;}
 }
 return function availability(){
   if(!pending||now()>=expires){
     expires=now()+900_000;
     pending=Promise.all(products.map(check)).then(values=>products.filter((_,i)=>values[i]));
   }
   return pending;
 };
}
export const availableKits=createOfferCheck();
