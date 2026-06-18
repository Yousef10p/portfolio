import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

export function CursorGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 80, damping: 20 });
  const springY = useSpring(y, { stiffness: 80, damping: 20 });
  const background = useMotionTemplate`radial-gradient(700px circle at ${springX}px ${springY}px, var(--glow-from), var(--glow-to) 40%, transparent 70%)`;

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <motion.div style={{
      position: 'fixed', inset: 0,
      pointerEvents: 'none', zIndex: 0,
      background,
    }}/>
  );
}

export function SectionHeading({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{opacity:0,y:50,scale:0.95}} whileInView={{opacity:1,y:0,scale:1}}
      viewport={{once:true,margin:'-40px'}} transition={{duration:0.65,ease:[0.22,1,0.36,1]}}
      style={{textAlign:'center',marginBottom:40}}>
      <p style={{fontFamily:'monospace',color:'var(--text-accent)',fontSize:11,letterSpacing:'0.15em',textTransform:'uppercase',marginBottom:10}}>{label}</p>
      <h2 className="section-heading-title" style={{fontFamily:'Space Grotesk, sans-serif',fontWeight:700,fontSize:34,color:'var(--text-primary)',marginBottom: subtitle ? 10 : 0}}>{title}</h2>
      {subtitle && <p style={{color:'var(--text-muted)',fontSize:13,maxWidth:420,margin:'0 auto'}}>{subtitle}</p>}
    </motion.div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(()=>{
    const fn=()=>setShow(window.scrollY>400);
    window.addEventListener('scroll',fn,{passive:true});
    return()=>window.removeEventListener('scroll',fn);
  },[]);

  if(!show) return null;
  return (
    <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"
      className="back-to-top"
      style={{position:'fixed',bottom:32,right:32,zIndex:50,width:40,height:40,borderRadius:10,
        background:'rgba(56,189,248,0.15)',border:'1px solid rgba(56,189,248,0.25)',
        color:'#38bdf8',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',
        animation:'pulse-glow 2s ease-in-out infinite'}}>
      <FiArrowUp size={17}/>
    </button>
  );
}
