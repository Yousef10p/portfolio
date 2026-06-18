import { motion } from 'framer-motion';
import { useTypingEffect } from '../../hooks';
import { me } from '../../data/content';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 50, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const words = ['Software Developer', 'AI Enthusiast', 'ML Engineer', 'Problem Solver'];

export default function Hero() {
  const typed = useTypingEffect(words, 80, 2000);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div style={{position:'absolute',top:'30%',left:'50%',transform:'translateX(-50%)',width:'500px',height:'300px',background:'rgba(56,189,248,0.04)',borderRadius:'50%',filter:'blur(60px)'}}/>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-5 max-w-2xl w-full mx-auto">
        <motion.div {...rise(0)} className="flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono c-accent"
          style={{background:'rgba(56,189,248,0.08)',borderColor:'rgba(56,189,248,0.2)'}}>
          <span style={{width:6,height:6,borderRadius:'50%',background:'var(--text-success)',display:'inline-block',animation:'pulse 2s infinite'}}/>
          Open to opportunities
        </motion.div>

        <motion.div {...rise(0.2)}>
          <h1 className="hero-title font-display font-bold mb-2" style={{fontSize:56,color:'var(--text-primary)'}}>
            Hi, I'm <span className="gradient-text glow-text">{me.name}</span>
          </h1>
          <div className="font-mono text-lg h-7 c-mono">
            <span className="c-accent">{'> '}</span>
            {typed}<span className="typing-cursor"/>
          </div>
        </motion.div>

        <motion.div {...rise(0.3)} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm"
          style={{background:'var(--bg-card)',border:'1px solid rgba(129,140,248,0.2)'}}>
          <span>🏆</span>
          <span className="c-secondary font-mono" style={{fontSize:12}}>GPA</span>
          <span className="gradient-text font-display font-bold">{me.gpa}</span>
          <span className="gpa-badge-university c-faint" style={{fontSize:12}}>· {me.university}</span>
        </motion.div>

        <motion.p {...rise(0.4)} className="c-secondary" style={{fontSize:14,lineHeight:1.7,maxWidth:420}}>
          Fresh First Honors graduate in Computer Science, passionate about <span className="c-accent">Software Development & Artificial Intelligence</span>,
          building practical applications, tackling complex challenges, and continuously expanding my knowledge through hands-on projects and learning.
        </motion.p>

        {me.cvFile && (
          <motion.div {...rise(0.5)} className="flex flex-wrap items-center justify-center gap-3">
            <a href={me.cvFile} download
              className="flex items-center font-semibold text-sm"
              style={{background:'var(--text-accent)',color:'var(--bg-base)',textDecoration:'none',padding:'3px 10px',borderRadius:12,gap:8,display:'flex',alignItems:'center'}}>
              <FiDownload size={14}/> Download CV
            </a>
          </motion.div>
        )}

        <motion.div {...rise(0.55)} className="flex items-center gap-3">
          {[
            {icon:FiGithub,   href:me.github,            label:'GitHub'},
            {icon:FiLinkedin, href:me.linkedin,           label:'LinkedIn'},
            {icon:FiMail,     href:`mailto:${me.email}`,  label:'Email'},
          ].map(({icon:Icon,href,label})=>(
            <a key={label} href={href} target={label!=='Email'?'_blank':undefined} rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-lg flex items-center justify-center c-secondary"
              style={{background:'var(--bg-card)',border:'1px solid var(--border)',textDecoration:'none'}}>
              <Icon size={17}/>
            </a>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2" style={{transform:'translateX(-50%)'}}>
        <div style={{width:20,height:32,border:'1px solid var(--border)',borderRadius:99,display:'flex',alignItems:'center',justifyContent:'center',animation:'float 2s ease-in-out infinite'}}>
          <div style={{width:4,height:8,background:'rgba(56,189,248,0.4)',borderRadius:99}}/>
        </div>
      </div>
    </section>
  );
}
