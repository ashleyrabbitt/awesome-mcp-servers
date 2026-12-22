import {handleLaunch} from './launch.mjs';
Deno.serve(req=>handleLaunch(req,{env:key=>Deno.env.get(key)}));
