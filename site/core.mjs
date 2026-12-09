export const uid=()=>globalThis.crypto?.randomUUID?.()??Math.random().toString(36).slice(2)+Date.now();
export const blank=()=>({version:1,workouts:[],history:[],active:null,timer:{mode:'stopwatch',seconds:90,elapsed:0,started:null}});
export function parse(text,title='Scheda importata'){
 let result=[],current={id:uid(),name:title,exercises:[]},unread=[];
 for(const raw of text.split(/\r?\n/)){const l=raw.trim();if(!l)continue;
 const m=l.match(/^(.+?)\s+(\d{1,2})\s*[x×*]\s*(\d{1,3}(?:\s*[-–/]\s*\d{1,3})?|AMRAP)\b(.*)$/i)||l.match(/^(.+?)\s+(\d{1,2})\s*(?:serie|sets)\s*(?:da|di|x|×)?\s*(\d{1,3}(?:\s*[-–/]\s*\d{1,3})?|AMRAP)\b(.*)$/i);
 if(m&&+m[2]>=1&&+m[2]<=30){let tail=m[4],r=tail.match(/(\d{1,3})\s*(min(?:uti)?|['’]|sec(?:ondi)?|s\b|["”])/i);let rest=r?Math.min(900,+r[1]*(/^(min|['’])/i.test(r[2])?60:1)):90;current.exercises.push({id:uid(),name:m[1].replace(/^\s*(?:\d+[.)]|[•–-])\s*/,'').trim(),sets:+m[2],reps:m[3],rest,notes:tail.replace(/^\s*[-–:]?\s*(?:recupero|rest)?\s*\d{1,3}\s*(?:min(?:uti)?|sec(?:ondi)?|s\b|['’"”])\s*[-–:]?\s*/i,'').trim()});}
 else if(/^(?:(?:giorno|day|allenamento|workout|sessione|scheda)\s+[a-z0-9]+\b.*|(?:luned[iì]|marted[iì]|mercoled[iì]|gioved[iì]|venerd[iì]|sabato|domenica|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b.*|(?:push|pull|legs|upper|lower|full\s*body)(?:\s+day)?\s*[:\-]?.*)$/i.test(l)){if(current.exercises.length)result.push(current);current={id:uid(),name:l,exercises:[]};}else unread.push(l);
 }if(current.exercises.length)result.push(current);return{workouts:result,unread};
}
export const total=w=>w.exercises.reduce((a,e)=>a+e.sets,0);
export function position(s){let n=s.logs.length;for(const e of s.workout.exercises){if(n<e.sets)return{e,num:n+1};n-=e.sets;}return null;}
export const volume=logs=>logs.reduce((a,l)=>a+(l.skipped?0:l.reps*l.weight),0);
export const clock=s=>{s=Math.max(0,Math.floor(s));return (s>=3600?String(Math.floor(s/3600)).padStart(2,'0')+':':'')+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
export function validWorkout(w){return w&&typeof w.name==='string'&&Array.isArray(w.exercises)&&w.exercises.length>0&&w.exercises.every(e=>typeof e.name==='string'&&e.name.trim()&&Number.isInteger(e.sets)&&e.sets>=1&&e.sets<=30&&typeof e.reps==='string'&&Number.isInteger(e.rest)&&e.rest>=0&&e.rest<=900);}
