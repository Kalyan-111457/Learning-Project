"use client";
import { useEffect,useState } from "react";
import api from "@/services/api";
export default function ResourceList({title,url,method="get"}:{title:string;url:string;method?:"get"|"post"}){
 const [data,setData]=useState<unknown[]>([]);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
 useEffect(()=>{(method==="get"?api.get(url):api.post(url)).then(r=>setData(Array.isArray(r.data)?r.data:[r.data])).catch(e=>setError(e.response?.data?.message??e.message)).finally(()=>setLoading(false));},[url,method]);
 return <main><h1>{title}</h1>{loading&&<p>Loading…</p>}{error&&<p className="error">{error}. Please log in first.</p>}<pre>{JSON.stringify(data,null,2)}</pre></main>;
}
