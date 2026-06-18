import { motion } from 'framer-motion';
import { SectionHeading } from '../ui';
import { me, about } from '../../data/content';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 55, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

export default function About() {
  return (
    <section id="about" style={{padding:'80px 0',background:'var(--bg-base)'}}>
      <div style={{maxWidth:800,margin:'0 auto',padding:'0 24px'}}>
        <SectionHeading label="// about" title="About Me"/>

        <motion.p {...fadeUp(0.1)} className="c-secondary"
          style={{textAlign:'center',fontSize:15,lineHeight:1.8,maxWidth:560,margin:'0 auto 40px'}}>
          {me.bio}
        </motion.p>

        <div className="about-cards">
          {about.cards.map((c, i) => (
            <motion.div key={c.label} {...fadeUp(i * 0.1)}
              style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:12,padding:16,textAlign:'center'}}>
              {c.logo
                ? <img src={c.logo} alt={c.value} style={{width:40,height:40,objectFit:'contain',margin:'0 auto 8px',display:'block'}}/>
                : <div style={{fontSize:24,marginBottom:8}}>{c.emoji}</div>
              }
              <div className="c-muted font-mono" style={{fontSize:11,marginBottom:4}}>{c.label}</div>
              <div className="c-white" style={{fontSize:12,fontWeight:600}}>{c.value}</div>
              {c.sub && <div className="c-muted" style={{fontSize:10,marginTop:2}}>{c.sub}</div>}
            </motion.div>
          ))}
        </div>

        <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:8}}>
          {about.interests.map((t, i) => (
            <motion.span key={t} {...fadeUp(0.2 + i * 0.07)}
              className="c-accent font-mono"
              style={{fontSize:12,padding:'6px 14px',borderRadius:99,background:'rgba(56,189,248,0.08)',border:'1px solid rgba(56,189,248,0.18)'}}>
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
