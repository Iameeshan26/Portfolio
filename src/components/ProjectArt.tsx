import {projects,type Project} from '../data/projects';
import {asset} from '../data/profile';

export default function ProjectArt({id,renderDiagram=false}:{kind:Project['kind'];id:string;renderDiagram?:boolean}){
 const project=projects.find(p=>p.id===id.replace(/^dialog-/,''))!;
 if(!renderDiagram||project.cover)return <img className="project-visual evidence-image" src={asset('images/projects/'+(project.cover??project.id+'.svg'))} alt={id.startsWith('dialog-')?project.evidence:''} loading="lazy" decoding="async"/>;
 const evidence:Record<string,{heading:string;rows:[string,string][]}>={
  expenses:{heading:'Controller + JPA model',rows:[['GET /expense/{id}','Lookup by authenticated owner'],['POST /expense','201 Created · user association'],['PUT /expense/{id}','Owner-scoped update'],['Expense entity','id · title · amount · category · date'],['Relationship','Expense → User (ManyToOne)']]},
  journal:{heading:'Controller + MongoDB model',rows:[['GET /journal','Entries for authenticated user'],['POST /journal','Create journal entry'],['GET /journal/id/{myId}','Retrieve an entry'],['journal_entries','id · title · content · date · sentiment'],['users','journalEntries via DBRef']]},
  ticketing:{heading:'Request + scope',rows:[['Session','Organization context'],['Servlet filter','Protected resource check'],['Role check','Authorized operation'],['JDBC / MySQL','Organization-scoped query']]},
  foodlens:{heading:'Image analysis and history',rows:[['Meal image','Django input handling'],['Gemini API','Food identification'],['Editable result','Human review / correction'],['MySQL','Meal history storage']]},
  vayu:{heading:'Intent router + retrieval',rows:[['FastAPI','Intent-specific routing'],['SQLite','Catalog and session data'],['BM25 + ChromaDB','Rank fusion and source metadata'],['Gemini','Cited synthesis / excerpt fallback'],['MCP stdio','Shared planning calculators']]},
  fracture:{heading:'Flask prediction pipeline',rows:[['/prediction','X-ray upload endpoint'],['VGG19','256 × 256 feature extractor'],['Saved scaler','Consistent feature scaling'],['Random Forest','Ten fracture classes'],['PIL','PDF report generation']]},
 };
 const visual=evidence[project.id];
 return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320" role="img" aria-label={project.evidence} className="project-visual evidence-diagram">
  <style>{`.evidence-kicker{font:12px monospace;letter-spacing:1.3px;fill:#9caec7}.evidence-title{font:23px Arial,sans-serif;fill:#edf2fb}.evidence-key{font:13px monospace;fill:#c1dcff}.evidence-value{font:12px Arial,sans-serif;fill:#d6dfeb}`}</style>
  <rect width="600" height="320" fill="#0b111a"/>
  <text x="28" y="32" className="evidence-kicker">IMPLEMENTATION EVIDENCE</text>
  <text x="28" y="65" className="evidence-title">{visual.heading}</text>
  <path d="M28 81H572" stroke="#435674"/>
  {visual.rows.map(([label,value],i)=><g key={label} transform={`translate(28 ${99+i*39})`}>
   <rect width="544" height="34" fill={i%2?'#101924':'#172231'} rx="2"/>
   <text x="10" y="22" className="evidence-key">{label}</text>
   <text x="252" y="22" className="evidence-value">{value}</text>
  </g>)}
 </svg>;
}
