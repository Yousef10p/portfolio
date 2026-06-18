import { motion } from 'framer-motion';
import { SectionHeading } from '../ui';
import { FiCheckCircle } from 'react-icons/fi';
import { education } from '../../data/content';

export default function Education() {
  return (
    <section id="education" style={{padding:'80px 0',background:'var(--bg-base)'}}>
      <div style={{maxWidth:960,margin:'0 auto',padding:'0 24px'}}>
        <SectionHeading label="// education" title="Education"/>

        <div style={{display:'flex',flexWrap:'wrap',gap:16,justifyContent:'center'}}>
          {education.map((edu, i) => (
            <motion.div key={edu.id}
              initial={{opacity:0,y:60,scale:0.93}} whileInView={{opacity:1,y:0,scale:1}}
              viewport={{once:true,margin:'-40px'}} transition={{duration:0.65,ease:[0.22,1,0.36,1],delay:i*0.18}}
              className="education-card" style={{
                flex:'1 1 280px',
                maxWidth:400,
                borderRadius:16,
                padding:24,
                background: edu.highlight ? 'rgba(56,189,248,0.04)' : 'var(--bg-card)',
                border: edu.highlight ? '1px solid rgba(56,189,248,0.15)' : '1px solid var(--border)',
              }}>
              {edu.logo ? (
                <img src={edu.logo} alt={edu.school} style={{width:56,height:56,borderRadius:10,marginBottom:12,objectFit:'contain',display:'block'}}/>
              ) : (
                <div style={{fontSize:28,marginBottom:12}}>{edu.emoji}</div>
              )}
              <span style={{fontSize:10,padding:'2px 8px',borderRadius:99,fontFamily:'monospace',
                background: edu.highlight ? 'rgba(56,189,248,0.1)' : 'rgba(129,140,248,0.1)',
                border: edu.highlight ? '1px solid rgba(56,189,248,0.2)' : '1px solid rgba(129,140,248,0.2)',
                color: edu.highlight ? 'var(--text-accent)' : 'var(--text-accent2)',
              }}>
                {edu.badge}
              </span>
              <div className="c-primary" style={{marginTop:10,marginBottom:2,fontFamily:'Space Grotesk,sans-serif',fontWeight:700,fontSize:16}}>
                {edu.school}
              </div>
              <div className="c-muted" style={{fontSize:12,marginBottom:14}}>
                {edu.degree} · {edu.period}
              </div>

              {edu.gpa && (
                <div style={{background:'var(--bg-inner)',borderRadius:10,padding:'12px 16px'}}>
                  <div className="c-muted font-mono" style={{fontSize:10,marginBottom:2}}>GPA</div>
                  <div style={{fontFamily:'Space Grotesk,sans-serif',fontWeight:700,fontSize:22,
                    background:`linear-gradient(135deg,var(--gradient-from),var(--gradient-to))`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
                    {edu.gpa}
                  </div>
                </div>
              )}

              {edu.honors && (
                <div style={{display:'flex',alignItems:'center',gap:8,marginTop:10,
                  background:'rgba(56,189,248,0.05)',border:'1px solid rgba(56,189,248,0.15)',
                  borderRadius:8,padding:'8px 12px'}}>
                  <span style={{fontSize:14}}>{edu.honors.icon}</span>
                  <span className="c-accent" style={{fontSize:11,fontWeight:600}}>{edu.honors.text}</span>
                </div>
              )}

              {edu.points && (
                <div style={{display:'flex',flexDirection:'column',gap:8}}>
                  {edu.points.map((p,i)=>(
                    <div key={i} style={{display:'flex',alignItems:'flex-start',gap:8}}>
                      <FiCheckCircle size={11} className="c-accent2" style={{marginTop:2,flexShrink:0}}/>
                      <span className="bullet-text c-secondary" style={{fontSize:11,lineHeight:1.5}}>{p}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
