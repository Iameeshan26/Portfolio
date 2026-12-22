export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export const profile = {
 name: 'Eeshan Dontaraju', fullName: 'D Eeshan Pavan Karteek', role: 'Software Engineer',
 email: 'eeshankarteek26@gmail.com', github: 'https://github.com/Iameeshan26', linkedin: 'https://linkedin.com/in/dontarajueeshan',
 resume: asset('resume/Eeshan_Karteek_Resume.pdf'), portrait: asset('images/portrait.webp'),
 summary: 'I build secure Java APIs and applications that use AI. I’m interested in how distributed systems stay reliable.',
};
export const chapters = [ ['identity','Home'], ['transformation','About'], ['knowledge','Expertise'], ['creation','Projects'], ['journey','Journey'], ['connection','Contact'] ] as const;
export const skills = [
 {name:'Java & Spring', subtitle:'Backend and secure application services', tags:['Java','Servlets','JDBC','REST APIs','Spring Boot','Spring Security','Spring Data JPA','Hibernate'], description:'Build secure APIs, service boundaries and persistence with Java and Spring.'},
 {name:'Data & persistence', subtitle:'Relational and document stores', tags:['PostgreSQL','MySQL','MongoDB','SQLite','ChromaDB','SQL'], description:'Model relational data, document collections and persistent vector indexes around application needs.'},
 {name:'Applied intelligence', subtitle:'From input to insight', tags:['Python','Gemini API','RAG','MCP','FastAPI','Django'], description:'Connect image understanding, grounded retrieval and tool-assisted workflows with input handling.'},
 {name:'Frontend engineering', subtitle:'Usable interfaces', tags:['React','JavaScript','HTML','CSS'], description:'Connect backend capabilities to interfaces with clear interaction and state.'},
 {name:'Development tools', subtitle:'Repeatable workflows', tags:['Git','GitHub','Docker','Maven','Postman'], description:'Use version control, build tooling, containers and API requests to support development.'},
 {name:'Computer science', subtitle:'Engineering fundamentals', tags:['DSA','OOP','DBMS','Operating systems','Networks'], description:'Apply data structures, object oriented design and systems fundamentals to software decisions.'},
];
export const layers = [
 {name:'Presentation', tech:'React · Client requests', description:'A usable interface turns intent into a request. Client state supports the interaction; the server remains the authority.'},
 {name:'API & security', tech:'REST · Spring Security', description:'Authenticate the caller, validate inputs, and enforce authorization. Expense Tracker checks ownership on protected expense operations.'},
 {name:'Business logic', tech:'Java · Spring Boot', description:'Keep application rules explicit and separate from transport and persistence. Service boundaries should follow actual needs.'},
 {name:'Persistence', tech:'PostgreSQL · MongoDB', description:'Model relationships deliberately. Use relational integrity for expenses and document-oriented persistence for journal entries.'},
 {name:'Infrastructure', tech:'Docker · Delivery', description:'A conceptual deployment boundary for the application and its dependencies. This diagram does not assert a live cloud deployment.'},
];
export const experience = [
 {date:'2026 — 2027', title:'Full Stack Developer Intern', org:'Zdotapps', detail:'Currently pursuing an internship in full stack development.', meta:'CURRENTLY PURSUING', current:true},
 {date:'2025 — 2026', title:'Generative AI Intern', org:'SmartBridge · Remote, India', detail:'Built multimodal Gemini API workflows across five functional modules. Developed input handling, prompt construction, and API integration; tested 20+ user scenarios and edge cases.', meta:'DEC 2025 — MAR 2026'},
 {date:'2022 — 2026', title:'B.Tech · Computer Science', org:'Sri Venkateshwara College of Engineering', detail:'Specialization in Artificial Intelligence & Machine Learning. Foundations in data structures, object-oriented programming, databases, operating systems, and computer networks.', meta:'CGPA 8.93 / 10 · TIRUPATI'},
 {date:'CERTIFICATION', title:'Building Real-World AI Applications', org:'Google Cloud Skills Boost', detail:'Gemini and Imagen. Exploring practical applications of generative AI.', meta:'GEMINI & IMAGEN'},
];
