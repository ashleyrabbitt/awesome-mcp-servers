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
 <span class="eyebrow">OPTIONAL · $49 USD · 7 DAYS</span>
 <h2>Featured Placement ($49 · 7 days)</h2>
 <p>After your listing is approved, you can request one of two labeled sponsored spots in the tool directory for 7 days. Dates are agreed first. Payment happens in Maker Desk after approval.</p>
 <p>Paying for promotion never changes approval, review speed or editorial ranking. Directory review stays free, and sending this form does not charge a card.</p>
 <a class="button light" href="${featuredHrefAttr('submit')}" data-featured-placement="submit" target="_blank" rel="noopener noreferrer">Request Featured Placement ↗</a>
 <p class="small-note">Opens the existing request form in a new tab so you can keep this submission. There is no charge to inquire. Stripe checkout is available only after approval.</p>
 </article>`;
}

export function featuredPlacementReceipt(){
 return `<article class="receipt-featured">
 <h4>Featured Placement <strong>$49 · 7 days</strong></h4>
 <p>Optional labeled sponsored spot after your listing is approved. Request a week now; payment happens in Maker Desk after approval. Paying for promotion never changes approval, review speed or editorial ranking.</p>
 <a class="button light" href="${featuredHrefAttr('receipt')}" data-featured-placement="receipt" data-receipt-offer="featured" target="_blank" rel="noopener noreferrer">Request Featured Placement ↗</a>
 </article>`;
}
