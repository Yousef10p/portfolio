import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { SectionHeading } from '../ui';
import { experience } from '../../data/content';

function ExperienceCard({ item }) {
  return (
    <div style={{
      background:'var(--bg-base)',
      border:'1px solid var(--border)',
      borderRadius:20,
      padding:28,
      borderTop:`3px solid ${item.color}`,
      height:'100%',
    }}>
      <div style={{display:'flex',alignItems:'flex-start',gap:14,marginBottom:20}}>
        <span style={{fontSize:30}}>{item.emoji}</span>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
            <span style={{fontSize:10,padding:'2px 8px',borderRadius:99,fontFamily:'monospace',
              background:`${item.color}15`,border:`1px solid ${item.color}30`,color:item.color}}>
              {item.type}
            </span>
            <span className="c-faint font-mono" style={{fontSize:11}}>{item.year}</span>
          </div>
          <h3 className="c-primary" style={{fontFamily:'Space Grotesk,sans-serif',fontWeight:700,fontSize:17,marginBottom:2}}>
            {item.title}
          </h3>
          <p className="c-secondary" style={{fontSize:13}}>{item.role}</p>
        </div>
      </div>

      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        {item.points.map((p,i)=>(
          <div key={i} style={{display:'flex',alignItems:'flex-start',gap:10}}>
            <FiCheckCircle size={13} style={{color:item.color,marginTop:2,flexShrink:0}}/>
            <p className="c-secondary" style={{fontSize:13,lineHeight:1.7,margin:0}}>{p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Carousel() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const touchStartX = useRef(null);

  const go = (newDir) => {
    setDir(newDir);
    setIndex(i => (i + newDir + experience.length) % experience.length);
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
      <div style={{position:'relative',overflow:'hidden',minHeight:320}}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <AnimatePresence custom={dir} mode="popLayout">
          <motion.div key={experience[index]?.id} custom={dir} variants={variants}
            initial="enter" animate="center" exit="exit"
            transition={{duration:0.3,ease:'easeInOut'}} style={{width:'100%'}}>
            <ExperienceCard item={experience[index]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {experience.length > 1 && (
        <>
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:16,marginTop:16}}>
            <button onClick={()=>go(-1)}
              style={{width:36,height:36,borderRadius:99,background:'var(--bg-card)',border:'1px solid var(--border)',
                color:'var(--text-nav)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
              <FiChevronLeft size={18}/>
            </button>
            <div style={{display:'flex',gap:6}}>
              {experience.map((_,i)=>(
                <button key={i} onClick={()=>{ setDir(i>index?1:-1); setIndex(i); }}
                  style={{width:i===index?20:6,height:6,borderRadius:99,border:'none',cursor:'pointer',
                    background:i===index?'var(--text-accent)':'var(--dot-inactive)',transition:'all 0.3s'}}/>
              ))}
            </div>
            <button onClick={()=>go(1)}
              style={{width:36,height:36,borderRadius:99,background:'var(--bg-card)',border:'1px solid var(--border)',
                color:'var(--text-nav)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
              <FiChevronRight size={18}/>
            </button>
          </div>
          <p className="c-muted font-mono" style={{textAlign:'center',fontSize:11,marginTop:8}}>
            {index + 1} / {experience.length}
          </p>
        </>
      )}
    </div>
  );
}

export default function Experience() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section id="experience" style={{padding:'80px 0',background:'var(--bg-alt)'}}>
      <div style={{maxWidth:960,margin:'0 auto',padding:'0 24px'}}>
        <SectionHeading label="// experience" title="Experience"/>
        {isMobile ? (
          <Carousel />
        ) : (
          <div style={{display:'flex',flexWrap:'wrap',gap:20,justifyContent:'center'}}>
            {experience.map(item=>(
              <div key={item.id} className="experience-card" style={{flex:'1 1 340px',maxWidth:480}}>
                <ExperienceCard item={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
