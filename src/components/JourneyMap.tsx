import {experience} from '../data/profile';

const milestones=[
 {index:2,label:'FOUNDATIONS',date:'2022–2026',x:57,y:173},
 {index:3,label:'AI LEARNING',date:'CERTIFICATION',x:142,y:116},
 {index:1,label:'GEN AI',date:'2025–2026',x:230,y:145},
 {index:0,label:'FULL STACK',date:'2026–2027',x:319,y:63},
];
export default function JourneyMap({selected,onSelect}:{selected:number;onSelect:(index:number)=>void}){
 const current=experience[selected];
 return <div className="journey-map">
  <div className="journey-map-heading"><span className="eyebrow">MILESTONES</span><span className="mono muted">2022 → PRESENT</span></div>
  <svg viewBox="0 0 380 233" aria-hidden="true" className="journey-route">
   <defs><radialGradient id="journey-glow"><stop stopColor="#649fff" stopOpacity=".32"/><stop offset="1" stopColor="#649fff" stopOpacity="0"/></radialGradient></defs>
   {[45,90,135,180].map(y=><path key={y} d={`M15 ${y}H365`} stroke="#8aa8cc" strokeOpacity=".1" strokeDasharray="3 5"/>)}
   <path d="M57 173C92 173 112 116 142 116S192 145 230 145 280 63 319 63" fill="none" stroke="#345579" strokeWidth="2"/>
   <path d="M57 173C92 173 112 116 142 116S192 145 230 145 280 63 319 63" fill="none" stroke="#94c2ff" strokeWidth="2" strokeDasharray="3 9" className="journey-travel"/>
   {milestones.map(m=><g key={m.index}>
    {selected===m.index&&<circle cx={m.x} cy={m.y} r="32" fill="url(#journey-glow)"/>}
    <circle cx={m.x} cy={m.y} r={selected===m.index?10:7} fill="#12253b" stroke={selected===m.index?'#a4cdff':'#5d7c9c'} strokeWidth="2"/>
    <circle cx={m.x} cy={m.y} r="3" fill={selected===m.index?'#c9e4ff':'#7599bc'}/>
    <text x={m.x} y={m.y+26} textAnchor="middle" fill="#a8b9cd" fontSize="9" fontFamily="monospace">{m.label}</text>
   </g>)}
  </svg>
  <div className="journey-milestone-buttons">{milestones.map(m=><button key={m.index} onMouseEnter={()=>onSelect(m.index)} onFocus={()=>onSelect(m.index)} onClick={()=>onSelect(m.index)} aria-pressed={selected===m.index}>{m.label}</button>)}</div>
  <div className="journey-map-detail" aria-live="polite"><p className="eyebrow">{current.date}</p><h3>{current.title}</h3><p>{current.org}</p></div>
 </div>
}
