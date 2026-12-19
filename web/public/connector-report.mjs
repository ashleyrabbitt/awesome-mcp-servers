// The guide uses a single site with Web impressions and clicks. No report values leave the calculator.
const asCount = raw => {
  const value = String(raw).trim();
  if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(value)) return null;
  const count = Number(value.replaceAll(',',''));
  return Number.isSafeInteger(count) && count <= 999_999_999_999 ? count : null;
};
const fmt = new Intl.NumberFormat('en-US',{maximumFractionDigits:3});
function rateLabel(value) {
  return value>0 && value<0.001 ? 'under 0.001%' : fmt.format(value)+'%';
}
export function period(values) {
  if(values.length!==4) throw new Error('Two pairs of daily impressions and clicks required');
  const numbers = values.map(asCount);
  const invalid = numbers.flatMap((n,i)=>n===null?[i]:[]);
  if(invalid.length) return {invalid,label:'Fill all four counts with whole numbers from 0 to 999,999,999,999.'};
  const [i1,c1,i2,c2]=numbers;
  if((!i1 && c1) || (!i2 && c2)) return {invalid:[...(!i1 && c1?[0,1]:[]),...(!i2 && c2?[2,3]:[])],label:'Check the day with clicks but no impressions.'};
  const impressions=i1+i2, clicks=c1+c2;
  if(!impressions) return {invalid, label:'No impressions. CTR is undefined.'};
  const rate=100*clicks/impressions;
  return {invalid,clicks,impressions,rate,label:fmt.format(clicks)+' clicks / '+fmt.format(impressions)+' impressions · '+rateLabel(rate)+' CTR'};
}
export function compare(first,last) {
  if(first.invalid.length || last.invalid.length) return 'Check the highlighted counts before comparing.';
  if(!first.impressions || !last.impressions) return 'Each period needs at least one impression to compare CTR.';
  const change=last.rate-first.rate;
  if(change===0) return 'CTR stayed at '+rateLabel(last.rate)+'.';
  const magnitude=Math.abs(change);
  const size=magnitude<0.001?'less than 0.001':fmt.format(magnitude);
  return 'CTR '+(change>0?'rose':'fell')+' by '+size+' percentage '+(size==='1'?'point':'points')+'.';
}
export function installReport(panel,track) {
  const fields=Array.from(panel.querySelectorAll('fieldset'));
  const region=panel.querySelector('[role="status"]');
  function recalculate(){
    const results=fields.map(field=>{
      const inputs=Array.from(field.querySelectorAll('input'));
      const result=period(inputs.map(f=>f.value));
      inputs.forEach((f,i)=>f.setAttribute('aria-invalid',String(result.invalid.includes(i))));
      field.querySelector('.cr-total').textContent=result.label;
      return result;
    });
    region.textContent=compare(...results);
  }
  panel.addEventListener('input',recalculate);
  panel.addEventListener('input',()=>track('connector_calculator_use'),{once:true});
  panel.querySelector('.cr-reset').addEventListener('click',()=>{
    for(const input of panel.querySelectorAll('input')) input.value=input.defaultValue;
    recalculate();
  });
  panel.addEventListener('click',event=>{
    const action=event.target.closest?.('[data-report-action]')?.dataset.reportAction;
    if(action==='sample') track('connector_csv_click');
    if(action==='starter') track('connector_starter_click');
  });
  recalculate();
  panel.querySelector('.cr-interactive').hidden=false;
}
if(typeof document!=='undefined'){
  const section=document.getElementById('connector-report');
  if(section) {
    if(typeof window.gtag!=='function') import('./analytics.js').catch(()=>{});
    installReport(section,name=>window.gtag?.('event',name,{guide_id:'windsor_connectors',transport_type:'beacon'}));
  }
}
