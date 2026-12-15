import ProjectActions from './ProjectActions';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useScene } from '../../context/SceneContext';
import { biography, journey, skills, credentials, resumes, socialItems, projects } from '../../radman-data';
import './PortfolioNotebook.css';

export function DocumentViewer({ item, onClose }) {
  const ref = useRef(null);
  const [zoomed,setZoomed] = useState(false);
  useEffect(() => { const el=ref.current; el.showModal(); return ()=>el.close(); }, []);
  return createPortal(<dialog ref={ref} className="radman-document" onCancel={onClose} aria-label={item.label || item.name}>
    <header><strong>{item.label || item.name}</strong><a href={item.document || item.image} download>Download original</a><button onClick={()=>setZoomed(v=>!v)} aria-pressed={zoomed}>{zoomed ? "Fit width" : "Zoom in"}</button><button onClick={onClose} autoFocus aria-label="Close document">Close ×</button></header>
    <div className={"document-pages"+(zoomed ? " is-zoomed" : "")}>{(item.pages || [item.image]).filter(Boolean).map((src,i)=><img key={src} src={src} alt={`${item.label || item.name} — page ${i+1}`} />)}</div>
  </dialog>,document.body);
}
export default function PortfolioNotebook() {
  const { hasEntered, currentRoom, isInRoom } = useScene();
  const [section,setSection]=useState(null);
  const [documentItem,setDocumentItem]=useState(null);
  const dialog=useRef(null);
  useEffect(()=>{if(section)dialog.current?.showModal();else dialog.current?.close();},[section]);
  if(!hasEntered || !isInRoom)return null;
  const documents=[...credentials.filter(c=>c.image),...resumes];
  return <>
    <nav className="radman-notebook-nav" aria-label="Room content">
      {currentRoom==='about' && ['Biography','Journey','Credentials'].map(s=><button key={s} onClick={()=>setSection(s)}>{s}</button>)}
      {(currentRoom==='studio' || currentRoom==='gallery') && <button onClick={()=>setSection(currentRoom==='studio'?'Studio index':'Project index')}>{currentRoom==='studio'?'Explore Studio':'Explore Projects'}</button>}
      {currentRoom==='contact' && <a href="mailto:rohullahr914@gmail.com">Email Rohullah ↗</a>}
    </nav>
    <dialog ref={dialog} className="radman-notebook" onCancel={()=>setSection(null)} aria-label={section || 'Portfolio notebook'}>
      <header><h2>{section}</h2><button onClick={()=>setSection(null)} aria-label="Close notebook">Close ×</button></header>
      <div className="notebook-body">
        {section==='Biography' && <>{biography.map(p=><p key={p}>{p}</p>)}<h3>Technical practice</h3>{Object.entries(skills).map(([label,items])=><p key={label}><strong>{label}</strong><br/>{items.join(' · ')}</p>)}</>}
        {section==='Journey' && <ol className="journey-timeline">{journey.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>}
        {section==='Credentials' && ['Professional experience','Certifications','Achievements','Resumes'].map(category=><section key={category}><h3>{category}</h3><div className="notebook-grid">{documents.filter(c=>c.category===category).map(c=><article key={c.name}><button className="document-preview" onClick={()=>setDocumentItem(c)}><img src={c.image} alt={c.name+' preview'} loading="lazy"/><strong>{c.name}</strong></button><p>{c.date} · {c.detail}</p><button onClick={()=>setDocumentItem(c)}>View fullscreen</button> <a href={c.document} download>Download</a></article>)}</div></section>)}
        {(section==='Studio index' || section==='Project index') && <div className="notebook-grid">{[...projects,...(section==='Studio index'?socialItems:[])].map(p=><article key={p.id}>
          {(p.poster || p.images?.[0] || p.frontTexture) && <a href={p.poster || p.images?.[0] || p.frontTexture} target="_blank" rel="noopener noreferrer" aria-label={`View ${p.name || p.title} artwork`}><img className={p.poster?'project-poster':''} src={p.poster || p.images?.[0] || p.frontTexture} alt={p.name || p.title} loading="lazy"/></a>}
          <h3>{p.name || p.title}</h3><p>{p.description}</p>
          <ProjectActions project={p}/>
        </article>)}</div>}
      </div>
    </dialog>
    {documentItem && <DocumentViewer item={documentItem} onClose={()=>setDocumentItem(null)}/>}
  </>;
}
