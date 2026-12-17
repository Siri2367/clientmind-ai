const API=import.meta.env.VITE_API_URL||'http://localhost:4000';
export function token(){return localStorage.getItem('cm_token')||''}
export async function api<T=any>(path:string,options:RequestInit={}):Promise<T>{
 const r=await fetch(`${API}${path}`,{...options,headers:{'Content-Type':'application/json',...(token()?{Authorization:`Bearer ${token()}`}:{ } ),...options.headers}});
 const data=await r.json().catch(()=>({error:'Invalid server response'}));if(!r.ok)throw new Error(data.error||`Request failed (${r.status})`);return data as T;
}
