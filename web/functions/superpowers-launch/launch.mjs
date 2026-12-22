const hash=async value=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function handleLaunch(request,{env,fetcher=fetch}={}){
  if(request.method!=='POST')return reply({error:'Method not allowed'},405);
  const site=request.headers.get('x-superpowers-key');
  if(!site||site.length<32)return reply({error:'Unauthorized'},401);
  try{
    const {action,data={},session=''}=await request.json();
    const sponsor=['sponsors','sponsor-desk','schedule'].includes(action);
    if(!sponsor&&!['stats','detail','queue','moderate','vote','rate','comment'].includes(action))return reply({error:'Unknown request'},400);
    const key=env('SUPABASE_SERVICE_ROLE_KEY');
    // The RPC checks the configured site digest, active account and admin role in the same transaction.
    const r=await fetcher(env('SUPABASE_URL')+'/rest/v1/rpc/'+(sponsor?'superpowers_sponsor_api':'superpowers_launch_api'),{
      method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({p_site:await hash(site),p_session:/^[a-f0-9]{64}$/.test(session)?await hash(session):null,p_action:action,p_data:data}),
      signal:AbortSignal.timeout(8500)
    });
    if(r.ok){
      const body=await r.json();
      return body.error?reply({error:body.error},body.status):reply(body);
    }
  }catch{}
  return reply({error:'The community is temporarily unavailable. Please retry.'},503);
}
