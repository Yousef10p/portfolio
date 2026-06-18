import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { SectionHeading } from '../ui';
import { projects, projectTags } from '../../data/content';

// ── Shared card UI ───────────────────────────────────────────
function ProjectCard({ p }) {
  return (
    <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:16,overflow:'hidden',display:'flex',flexDirection:'column',position:'relative',height:'100%'}}>
      <div style={{height:3,background:p.color}}/>
      {p.image ? (
        <div style={{position:'relative',height:160,overflow:'hidden',background:`${p.color}08`}}>
          <img src={p.image} alt={p.title} style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
          <span style={{position:'absolute',bottom:8,left:10,fontSize:22}}>{p.emoji}</span>
          {p.soon&&<span className="c-muted font-mono" style={{position:'absolute',top:8,right:10,fontSize:10,padding:'2px 8px',borderRadius:99,background:'var(--bg-card)',border:'1px solid var(--border)'}}>Soon</span>}
        </div>
      ) : (
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',padding:'28px 0',fontSize:40,background:`${p.color}08`}}>
          {p.emoji}
          {p.soon&&<span className="c-muted font-mono" style={{position:'absolute',top:12,right:12,fontSize:10,padding:'2px 8px',borderRadius:99,background:'var(--bg-card)',border:'1px solid var(--border)'}}>Soon</span>}
        </div>
      )}
      <div style={{padding:'14px 16px 16px',display:'flex',flexDirection:'column',flex:1}}>
        <h3 className="c-primary" style={{fontFamily:'Space Grotesk,sans-serif',fontWeight:600,fontSize:14,marginBottom:6}}>{p.title}</h3>
        <p className="c-secondary" style={{fontSize:12,lineHeight:1.6,flex:1,marginBottom:10}}>{p.desc}</p>
        <div style={{display:'flex',flexWrap:'wrap',gap:4,marginBottom:10}}>
          {p.tech.map(t=>(
            <span key={t} style={{fontSize:10,padding:'2px 8px',borderRadius:4,fontFamily:'monospace',color:p.color,background:`${p.color}12`,border:`1px solid ${p.color}25`}}>{t}</span>
          ))}
        </div>
        <div style={{display:'flex',gap:12,paddingTop:10,borderTop:'1px solid var(--border)'}}>
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            className="c-muted font-mono"
            style={{display:'flex',alignItems:'center',gap:5,fontSize:11,textDecoration:'none'}}>
            <FiGithub size={12}/> Code
          </a>
          {p.demo&&<a href={p.demo} target="_blank" rel="noopener noreferrer"
            className="c-muted font-mono"
            style={{display:'flex',alignItems:'center',gap:5,fontSize:11,textDecoration:'none'}}>
            <FiExternalLink size={12}/> Demo
          </a>}
        </div>
      </div>
    </div>
  );
}

// ── Mobile carousel ──────────────────────────────────────────
function Carousel({ filtered }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const touchStartX = useRef(null);

  // Reset to first card when filter changes
  useEffect(() => { setIndex(0); }, [filtered]);

  const go = (newDir) => {
    setDir(newDir);
    setIndex(i => (i + newDir + filtered.length) % filtered.length);
  };

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd   = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
    touchStartX.current = null;
  };

  const variants = {
    enter:  (d) => ({ x: d > 0 ? 280 : -280, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (d) => ({ x: d > 0 ? -280 : 280, opacity: 0 }),
  };

  return (
    <div>
      {/* Card area */}
      <div style={{position:'relative',overflow:'hidden',minHeight:360}}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <AnimatePresence custom={dir} mode="popLayout">
          <motion.div
            key={filtered[index]?.id}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{duration:0.3,ease:'easeInOut'}}
            style={{width:'100%'}}
          >
            <ProjectCard p={filtered[index]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:16,marginTop:16}}>
        <button onClick={()=>go(-1)}
          style={{width:36,height:36,borderRadius:99,background:'var(--bg-card)',border:'1px solid var(--border)',
            color:'var(--text-nav)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
          <FiChevronLeft size={18}/>
        </button>

        {/* Dots */}
        <div style={{display:'flex',gap:6}}>
          {filtered.map((_,i)=>(
            <button key={i} onClick={()=>{ setDir(i>index?1:-1); setIndex(i); }}
              style={{width: i===index ? 20 : 6, height:6, borderRadius:99, border:'none', cursor:'pointer',
                background: i===index ? 'var(--text-accent)' : 'var(--dot-inactive)',
                transition:'all 0.3s'}}
            />
          ))}
        </div>

        <button onClick={()=>go(1)}
          style={{width:36,height:36,borderRadius:99,background:'var(--bg-card)',border:'1px solid var(--border)',
            color:'var(--text-nav)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
          <FiChevronRight size={18}/>
        </button>
      </div>

      {/* Counter */}
      <p className="c-muted font-mono" style={{textAlign:'center',fontSize:11,marginTop:8}}>
        {index + 1} / {filtered.length}
      </p>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────
export default function Projects() {
  const [active, setActive] = useState('All');
  const [isMobile, setIsMobile] = useState(false);
  const filtered = active === 'All' ? projects : projects.filter(p => p.tag === active);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section id="projects" style={{padding:'80px 0',background:'var(--bg-base)'}}>
      <div style={{maxWidth:960,margin:'0 auto',padding:'0 24px'}}>
        <SectionHeading label="// projects" title="Things I've Built"/>

        {/* Filter tabs */}
        <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:8,marginBottom:32}}>
          {projectTags.map(t=>(
            <button key={t} onClick={()=>setActive(t)} style={{
              fontSize:12,padding:'6px 16px',borderRadius:99,fontFamily:'monospace',cursor:'pointer',transition:'all 0.2s',
              background: active===t ? 'var(--text-accent)' : 'var(--bg-card)',
              color: active===t ? 'var(--bg-base)' : 'var(--text-nav)',
              border: active===t ? 'none' : '1px solid var(--border)',
              fontWeight: active===t ? 700 : 400,
            }}>{t}</button>
          ))}
        </div>

        {/* Mobile → carousel | Desktop → grid */}
        {isMobile ? (
          <Carousel filtered={filtered} />
        ) : (
          <div className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((p,i)=>(
                <motion.div key={p.id} layout
                  initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:0.95}}
                  transition={{delay:i*0.05}}>
                  <ProjectCard p={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
