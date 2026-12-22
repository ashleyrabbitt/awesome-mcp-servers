import {siteOrigin} from './site-config.mjs';
import {escapeHTML as e} from './catalog.mjs';

const profile = id => typeof id==='string' && /^[a-z0-9-]{1,120}$/.test(id) ? siteOrigin+'/tools/'+id : '';
const badgeText='✳ Listed on AI Superpower';
const style='display:inline-block;background:#153e33;color:#fffefa;font:600 15px/1.5 system-ui,sans-serif;padding:10px 17px;border-radius:24px;text-decoration:none';
export function badgeHTML(id){
  const url=profile(id);
  return url ? `<a href="${url}" rel="nofollow" style="${style}">${badgeText}</a>` : '';
}

// Compare the snippet as text. Pasted markup never reaches an HTML parser or a network request.
export function checkBadge(id,paste){
  const expected=badgeHTML(id);
  return !!expected && typeof paste==='string' && paste.trim()===expected;
}

export function launchBadge(t){
  const url=profile(t?.id);
  if(!url)return '';
  const name=String(t.name||'this tool').replace(/\s+/g,' ').trim();
  const message='Explore '+name+' on AI Superpower.';
  const x=new URL('https://x.com/intent/tweet');
  x.searchParams.set('text',message);
  x.searchParams.set('url',url);
  const linkedIn=new URL('https://www.linkedin.com/sharing/share-offsite/');
  linkedIn.searchParams.set('url',url);
  return `<section class="launch-badge" data-badge-id="${e(t.id)}" aria-label="Share this listing">
    <div class="lb-share"><h2>Share this listing</h2>
      <div><button type="button" class="button light" data-lb-copy="link">Copy link</button>
      <a href="${e(x.href)}" rel="noopener noreferrer nofollow" target="_blank">Share on X</a>
      <a href="${e(linkedIn.href)}" rel="noopener noreferrer nofollow" target="_blank">Share on LinkedIn</a></div>
    </div>
    <p class="lb-message" data-lb-result role="status"></p>
    <details><summary>Get share text or a website badge</summary>
      <div class="lb-columns"><div>
        <h3>Start a conversation</h3>
        <p>Copy the draft and edit it before posting. Social links open a separate window for your review.</p>
        <label>Share text<textarea readonly rows="3" data-lb-text>${e(message+' '+url)}</textarea></label>
        <button type="button" class="button light" data-lb-copy="text">Copy share text</button>
        <p class="lb-message" data-lb-result role="status"></p>
      </div><div>
        <h3>Add a badge to your site</h3>
        <p>This optional link points to the public listing. It makes no claim of endorsement.</p>
        <a class="lb-preview" href="${e(url)}" rel="noopener noreferrer nofollow" target="_blank">${badgeText}</a>
        <label>Badge HTML<textarea readonly rows="4" spellcheck="false" data-lb-code>${e(badgeHTML(t.id))}</textarea></label>
        <button type="button" class="button light" data-lb-copy="code">Copy badge HTML</button>
        <p class="lb-message" data-lb-result role="status"></p>
        <details><summary>Check my badge code</summary>
          <p>Paste just the snippet from your editor. This checks the exact code on this device. It cannot confirm a live installation.</p>
          <label>Code to check<textarea rows="3" maxlength="1200" spellcheck="false" autocomplete="off" data-lb-paste></textarea></label>
          <button type="button" class="button" data-lb-test>Check snippet</button>
          <p class="lb-message" data-lb-check-status role="status"></p>
        </details>
      </div></div>
    </details>
  </section>`;
}

if(typeof document!=='undefined' && document.addEventListener){
  document.addEventListener('click',async event=>{
    const button=event.target.closest?.('[data-lb-copy],[data-lb-test]');
    const panel=button?.closest('[data-badge-id]');
    if(!panel)return;
    const id=panel.dataset.badgeId;
    if(button.hasAttribute('data-lb-test')){
      const paste=panel.querySelector('[data-lb-paste]').value;
      panel.querySelector('[data-lb-check-status]').textContent=checkBadge(id,paste)
        ? 'Match. This code links to this listing. After publishing, open the badge to test it.'
        : 'The snippet differs. Copy the badge HTML above and check again.';
      return;
    }
    const key=button.dataset.lbCopy;
    const target=key==='link'?panel:button.parentElement;
    const status=target.querySelector('[data-lb-result]');
    const field=key==='text'?panel.querySelector('[data-lb-text]'):panel.querySelector('[data-lb-code]');
    const value=key==='link'?profile(id):field.value;
    try{
      await navigator.clipboard.writeText(value);
      status.textContent=key==='link'?'Listing link copied.':key==='text'?'Share text copied.':'Badge HTML copied.';
    }catch{
      if(key==='link'){status.textContent='Copy this link manually — '+value;return;}
      field.focus();field.select();
      status.textContent='Text selected. Use your device’s Copy command.';
    }
  });
  document.addEventListener('input',event=>{
    if(event.target.matches?.('[data-lb-paste]')){
      event.target.closest('[data-badge-id]').querySelector('[data-lb-check-status]').textContent='';
    }
  });
}
