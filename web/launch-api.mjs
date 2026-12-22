const prefix='/api/launch-community/';
const reply=(body,status=200)=>({body,status,headers:{'Cache-Control':'private, no-store'}});
const fail=(error,status)=>reply({error},status);
export async function launchRequest(req,{base=process.env.SUPERPOWERS_SUPABASE_URL,key=process.env.SUPERPOWERS_BUSINESS_KEY,fetcher=fetch}={}){
  try{
    const url=new URL(req.url,'https://aisuperpower.cc'),action=url.pathname.slice(prefix.length);
    if(!url.pathname.startsWith(prefix)||!['sponsors','sponsor-desk','schedule','stats','detail','queue','vote','rate','comment','moderate'].includes(action))return fail('Not found',404);
    const read=['sponsors','sponsor-desk','stats','detail','queue'].includes(action);
    if(req.method!==(read?'GET':'POST'))return fail('Method not allowed',405);
    const session=(req.headers.cookie||'').match(/(?:^|;\s*)sp_session=([a-f0-9]{64})(?:;|$)/)?.[1]||'';
    let data={};
    if(read){
      if(action!=='stats')data={tool_id:url.searchParams.get('tool_id'),state:url.searchParams.get('state'),offset:url.searchParams.get('offset')};
    }else{
      const permitted=['https://aisuperpower.cc','https://www.aisuperpower.cc'];
      if(process.env.NODE_ENV!=='production')permitted.push('http://localhost:8080');
      if(req.headers['sec-fetch-site']==='cross-site'||!permitted.includes(req.headers.origin))return fail('Submit from AI Superpower.',403);
      if(!session)return fail('Sign in to participate.',401);
      if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return fail('JSON required',415);
      const chunks=[];
      let size=0;
      for await(const chunk of req){
        size+=Buffer.byteLength(chunk);
        if(size>8000)return fail('Request too large',413);
        chunks.push(Buffer.from(chunk));
      }
      try{data=JSON.parse(Buffer.concat(chunks).toString())}catch{return fail('Invalid JSON',400)}
      if(!data||typeof data!=='object'||Array.isArray(data))return fail('Invalid request',400);
    }
    if(['detail','vote','rate','comment'].includes(action)&&!(typeof data.tool_id==='string'&&/^[a-z0-9-]{1,180}$/.test(data.tool_id)))return fail('Invalid tool',400);
    if(['moderate','schedule'].includes(action)&&!(typeof data.id==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(data.id)))return fail('Invalid comment',400);
    if(action==='comment'&&typeof data.body!=='string')return fail('Enter a comment',400);
    if(!base||!key)return fail('Community access is unavailable.',503);
    const r=await fetcher(base+'/functions/v1/superpowers-launch',{
      method:'POST',headers:{'Content-Type':'application/json','x-superpowers-key':key},
      body:JSON.stringify({action,data,session}),signal:AbortSignal.timeout(12000)
    });
    if(r.ok||[400,401,403,404,409,429].includes(r.status))return reply(await r.json(),r.status);
  }catch{}
  return fail('Community access is temporarily unavailable. Please retry.',503);
}
