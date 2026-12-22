import type { Project } from '../data/projects';

// Each illustration describes the verified workflow of its own project.
export default function ProjectArt({kind,id}:{kind:Project['kind'];id:string}){
 const project=id.replace(/^dialog-/, "");
 const title= project==='expenses'?'Expense records and ownership':project==='ticketing'?'Organization scoped tickets':kind==='food'?'Food image analysis':kind==='drone'?'Document retrieval and tools':'Journal document storage';
 return <svg viewBox="0 0 600 320" role="img" aria-label={`${title}, conceptual illustration`} className="project-visual">
 <defs><pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#8296b0" strokeOpacity=".12"/></pattern><linearGradient id={`panel-${id}`} x2="1" y2="1"><stop stopColor="#263749"/><stop offset="1" stopColor="#101823"/></linearGradient></defs>
 <rect width="600" height="320" fill="#0b111a"/><rect width="600" height="320" fill={`url(#grid-${id})`}/>
 {project==='expenses'?<g>
  <rect x="74" y="42" width="452" height="238" rx="5" fill={`url(#panel-${id})`} stroke="#52677e"/>
  <path d="M74 78h452M190 78v202" stroke="#52677e"/><text x="95" y="65">EXPENSES</text><text x="96" y="105">RECORDS</text><text x="96" y="130">ACCOUNT</text>
  {[0,1,2,3].map(i=><g key={i}><rect x="214" y={101+i*39} width="285" height="28" rx="2" fill="#172433"/><circle cx="229" cy={115+i*39} r="5" fill={i===1?'#579aff':'#8198b2'}/><path d={`M245 ${115+i*39}h${65+i*13}m45 0h38`} stroke="#9aacbe" strokeWidth="3" opacity=".65"/></g>)}
 </g>:project==='ticketing'?<g>
  {[0,1].map((n)=><g key={n} transform={`translate(${n*242+65} 70)`}><rect width="222" height="187" rx="5" fill="#101c29" stroke={n?'#61768f':'#579aff'} strokeDasharray="5 4"/><text x="15" y="23">TENANT {n===0?'A':'B'}</text>{[0,1,2].map(i=><g key={i}><rect x="16" y={39+i*43} width="190" height="33" fill="#213247"/><path d={`M28 ${55+i*43}h75`} stroke="#9caec4" strokeWidth="3"/><circle cx="187" cy={55+i*43} r="4" fill="#579aff"/></g>)}</g>)}
 </g>:kind==='food'?<g>
  <rect x="52" y="66" width="166" height="175" rx="4" fill="#172434" stroke="#657b95"/><circle cx="135" cy="145" r="48" fill="#263d50" stroke="#a4b7c9"/><circle cx="135" cy="145" r="36" fill="none" stroke="#8195aa"/>{Array.from({length:7},(_,i)=><ellipse key={i} cx={135+Math.cos(i*2.4)*22} cy={145+Math.sin(i*2.4)*22} rx="9" ry="5" fill="#8ca2b7" transform={`rotate(${i*31} ${135+Math.cos(i*2.4)*22} ${145+Math.sin(i*2.4)*22})`}/>)}<path className="scan-line" d="M68 133h134" stroke="#579aff" strokeWidth="2"/>
  <path d="M222 152h90" stroke="#579aff" strokeDasharray="5 6"/><rect x="316" y="79" width="230" height="153" rx="4" fill="#172434" stroke="#657b95"/><text x="335" y="105">MEAL DETAILS</text>{[0,1,2].map(i=><path key={i} d={`M336 ${128+i*27}h${150-i*25}`} stroke="#839bb5" strokeWidth="4"/>)}
 </g>:kind==='drone'?<g>
  {[0,1,2].map(i=><g key={i} transform={`translate(${64+i*12} ${79+i*12})`}><rect width="125" height="139" rx="3" fill="#192a3b" stroke="#687f98"/><path d="M15 25h92M15 42h75M15 59h90M15 76h60" stroke="#8fa4b9" strokeWidth="3"/></g>)}<path d="M211 156h88" stroke="#579aff" strokeDasharray="5 5"/><circle cx="330" cy="156" r="28" fill="#203b56" stroke="#579aff"/><path d="M359 156l58-55m-58 55 58 55" stroke="#718aa4"/>{[100,210].map(y=><g key={y}><rect x="418" y={y-22} width="123" height="44" fill="#192a3b" stroke="#687f98"/><path d={`M434 ${y}h88`} stroke="#9fb1c4" strokeWidth="3"/></g>)}
 </g>:<g>
  <path d="M97 71h177v177H97z" fill="#182536" stroke="#657b95"/><path d="M113 94h145M113 119h115M113 144h135M113 169h90M113 194h125" stroke="#93a8bf" strokeWidth="4"/><path d="M280 160h82" stroke="#579aff" strokeDasharray="5 5"/>
  {[0,1,2].map(i=><g key={i} transform={`translate(367 ${62+i*58})`}><ellipse cx="72" cy="13" rx="66" ry="13" fill="#2b4057" stroke="#718ba5"/><path d="M6 13v29c0 17 132 17 132 0V13" fill="#182b40" stroke="#718ba5"/><ellipse cx="72" cy="13" rx="66" ry="13" fill="#293e55" stroke="#718ba5"/></g>)}
 </g>}
 </svg>;
}
