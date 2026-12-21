import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UILayout from "@/UI/Elements/Layout";
import { apiUrl } from "@/config";
import { ErrorToaster } from "@/UI/Elements/Toast";

type Student={_id:string;name:string;grade:string};
export default function SelectStudent(){
 const {id=""}=useParams(); const navigate=useNavigate(); const [students,setStudents]=useState<Student[]>([]); const [selected,setSelected]=useState(""); const [loading,setLoading]=useState(true);
 useEffect(()=>{(async()=>{try{const r=await fetch(`${apiUrl}/api/learning-cycle/students`,{headers:{Authorization:`Bearer ${localStorage.getItem("token")||""}`}});const p=await r.json();if(!r.ok)throw new Error(p.message||"Unable to load profiles");setStudents(p.data||[]);}catch(e:any){ErrorToaster(e.message||"Unable to load profiles");}finally{setLoading(false);}})();},[]);
 const open=async()=>{if(!selected)return;try{const r=await fetch(`${apiUrl}/api/learning-cycle/${id}/assessment?childId=${encodeURIComponent(selected)}`,{headers:{Authorization:`Bearer ${localStorage.getItem("token")||""}`}});const p=await r.json();if(!r.ok)throw new Error(p.message||"Unable to open assessment");sessionStorage.setItem(`slc:${id}:${selected}`,JSON.stringify(p.data));navigate(`/learning-cycle/${id}/attempt/${selected}`);}catch(e:any){ErrorToaster(e.message||"Unable to open assessment");}};
 return <UILayout><main className="mx-auto max-w-xl space-y-4 p-5"><h1 className="text-2xl font-bold">Select Student Profile</h1><p className="text-sm text-slate-600">Choose which child will attempt this common grade-level paper. Answers and results are kept separately for each child.</p>{loading?<p>Loading profiles…</p>:<><select className="w-full rounded-lg border p-3" value={selected} onChange={e=>setSelected(e.target.value)}><option value="">Select student</option>{students.map(s=><option key={s._id} value={s._id}>{s.name} — Class {s.grade}</option>)}</select><button disabled={!selected} onClick={open} className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white disabled:opacity-50">Continue to Assessment</button></>}</main></UILayout>;
}
