import {list,put} from '@vercel/blob';
import {randomUUID,timingSafeEqual,createHash} from 'node:crypto';
const hash=v=>createHash('sha256').update(v).digest();
const key='nc-store/catalog.json';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 try{
 if(req.method==='GET'){
 if(!process.env.BLOB_READ_WRITE_TOKEN)return res.json({});
 const {blobs}=await list({prefix:key,limit:1});
 if(!blobs.length)return res.json({});
 const r=await fetch(blobs[0].url+'?t='+Date.now());if(!r.ok)throw Error();
 return res.json(await r.json())
 }
 if(req.method!=='POST')return res.status(405).end();
 if(!process.env.ADMIN_PASSWORD||!process.env.BLOB_READ_WRITE_TOKEN)return res.status(503).end();
 if(!timingSafeEqual(hash(req.headers.authorization||''),hash('Bearer '+process.env.ADMIN_PASSWORD)))return res.status(401).end();
 const {action,data}=req.body;
 if(action==='login')return res.json({ok:true});
 if(action==='photo'&&typeof data==='string'&&data.length<3800000){
 const bytes=Buffer.from(data,'base64');
 if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')return res.status(400).end();
 const {url}=await put('nc-store/photos/'+randomUUID()+'.webp',bytes,{access:'public',contentType:'image/webp'});
 return res.json({url})
 }
 if(action!=='publish'||!Array.isArray(data)||data.length>100||!data.every(p=>/^[a-z0-9-]+$/.test(p.id)&&typeof p.name==='string'&&p.name.length<=200&&typeof p.description==='string'&&p.description.length<=1700&&(!p.img||/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/nc-store\/photos\/[a-z0-9-]+\.webp$/.test(p.img))))return res.status(400).end();
 const items=data.map(({id,name,description,img})=>({id,name,description,img}));
 await put(key,JSON.stringify({items}),{access:'public',contentType:'application/json',allowOverwrite:true,addRandomSuffix:false,cacheControlMaxAge:60});
 return res.json({ok:true})
 }catch{return res.status(500).json({error:'Storage unavailable'})}
}
