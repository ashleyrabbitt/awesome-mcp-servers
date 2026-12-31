const vias=new Set(['submit','receipt']);

export function featuredPlacementHref(via){
 const params=new URLSearchParams({offer:'featured'});
 if(vias.has(via))params.set('via',via);
 return '/advertise?'+params.toString()+'#request';
}

function featuredHrefAttr(via){
 return featuredPlacementHref(via).replaceAll('&','&amp;');
}

export function featuredPlacementCard(){
 return `<article class="kit-card submit-featured" id="featured-placement">
 <h2>Featured Placement · $49 for 7 days</h2>
 <p>New tool? <a href="#listing-form">Submit for free below ↓</a> Paying for promotion never changes approval, review speed or editorial ranking.</p>
 <p>Already listed? Sign in with your submission email and choose <strong>Promote this tool</strong> to fill in your listing automatically.</p>
 <a class="button" href="/maker" target="_blank" rel="noopener noreferrer">Find my listing in Maker Desk ↗</a>
 <a class="button light" href="${featuredHrefAttr('submit')}" data-featured-placement="submit" target="_blank" rel="noopener noreferrer">I have my listing link ↗</a>
 <p class="small-note">Both links open in a new tab. There’s no charge to request one of two labeled sponsored spots. Pay $49 in Maker Desk only after we approve your request and agree on dates.</p>
 </article>`;
}

export function featuredPlacementReceipt(){
 return `<article class="receipt-featured">
 <h4>Featured Placement <strong>$49 · 7 days</strong></h4>
 <p>Your new listing is pending. Sign in after approval with your submission email and choose <strong>Promote this tool</strong> to request a sponsored week. Paying for promotion never changes approval, review speed or editorial ranking.</p>
 <a class="button light" href="/maker" target="_blank" rel="noopener noreferrer">Check my listing in Maker Desk ↗</a>
 <p><a href="${featuredHrefAttr('receipt')}" data-featured-placement="receipt" data-receipt-offer="featured" target="_blank" rel="noopener noreferrer">Request a week for an already published tool ↗</a></p>
 </article>`;
}
