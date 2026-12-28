const API=import.meta.env.VITE_API_URL||'http://localhost:5000/api';
export async function api(path,{method='GET',body,auth=false}={}){const res=await fetch(`${API}${path}`,{method,credentials:'include',headers:{'Content-Type':'application/json',...(auth?{'X-Requested-With':'XMLHttpRequest'}:{})},body:body===undefined?undefined:JSON.stringify(body)});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.message||`Request failed (${res.status})`);return data}
export {API};
