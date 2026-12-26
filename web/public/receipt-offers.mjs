import {browserMeasurementAllowed} from './task-metrics.mjs';
import {escapeHTML as e} from './catalog.mjs';
import {studioReceipt} from './founder-studio.mjs';
import {featuredPlacementReceipt} from './featured-placement.mjs';

const options = ['listing-copy','sponsored-demo','featured'];
export function listingReceipt(kind, result) {
 const tool=kind==='tool';
 return `<h2>Received. Your listing is in the review queue.</h2>
 <p>Save your reference <strong>${e(result.reference)}</strong>. ${result.email_sent?'We emailed you a receipt.':'Email delivery is pending. Keep this page open until you copy the reference.'}</p>
 <p><a href="/maker">Check status in Maker Desk</a> · <a href="/advertise?offer=listing-help#request">Get free support</a> · <a href="/submit${tool?'':'?kind=service'}">Submit another ${tool?'tool':'service'}</a></p>
 <p>Review is free. Your listing is pending, your contact email stays private and you haven’t been added to a mailing list.</p>
 ${tool?`<section class="receipt-options" aria-labelledby="receipt-choice">
 <h3 id="receipt-choice">Help buyers see what your tool does</h3>
 <p>These services are optional. They have no effect on approval, timing or ranking.</p>
 <article><h4>Directory copy review <strong>$99</strong></h4>
 <p>Get a rewritten description, three use cases, a call to action and one revision. Keep the copy for your own site.</p>
 <div class="receipt-example"><small>Sample rewrite</small>
 <s>AI-powered productivity for sales.</s>
 <q>Turn a sales call transcript into a follow-up email with a named owner and due date for each next step.</q></div>
 <a class="button" href="/advertise?offer=listing-copy&amp;via=receipt#request" data-receipt-offer="listing-copy" target="_blank" rel="noopener noreferrer">Request a copy review ↗</a></article>
 <article><h4>Sponsored product demo <strong>$249</strong></h4>
 <p>Show one task in a 60–90 second recording with sample data, captions, a sponsor label, a link and one revision.</p>
 <a class="button light" href="/advertise?offer=sponsored-demo&amp;via=receipt#request" data-receipt-offer="sponsored-demo" target="_blank" rel="noopener noreferrer">Discuss a demo ↗</a></article>
 <p>Prices in USD. Requests open in a new tab. Agree on scope, dates and any placement before you pay.</p>
 ${featuredPlacementReceipt()}
 </section>${studioReceipt()}`:'<a href="/services">Explore the service directory ↗</a>'}`;
}

// Track only fixed offer IDs and actions. Receipt references and form data stay out of analytics.
export function receiptEvent(event,offer,scope=window){
 try{
  if(!options.includes(offer)||!['view','click','request'].includes(event)||
     !browserMeasurementAllowed(scope)||typeof scope.gtag!=='function')return;
  if(event==='request'){
   const params=new URLSearchParams(scope.location.search);
   if(scope.location.pathname!=='/advertise'||params.get('via')!=='receipt'||params.get('offer')!==offer)return;
  }else if(scope.location.pathname!=='/submit')return;
  scope.gtag('event','receipt_offer_'+event,{offer_id:offer,page_location:scope.location.origin+scope.location.pathname,page_referrer:''});
 }catch{/* Measurement must never change a successful receipt. */}
}
export function watchReceipt(root){
 const links=root.querySelectorAll('[data-receipt-offer]');
 if(!links.length)return;
 for(const link of links)link.addEventListener('click',()=>receiptEvent('click',link.dataset.receiptOffer));
 if(!window.IntersectionObserver||!browserMeasurementAllowed(window))return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting||entry.intersectionRatio<0.5)continue;
   receiptEvent('view',entry.target.dataset.receiptOffer);
   observer.unobserve(entry.target);
  }
 },{threshold:0.5});
 const close=()=>observer.disconnect();
 document.addEventListener('site:navigate',close,{once:true});
 for(const link of links)observer.observe(link);
}
