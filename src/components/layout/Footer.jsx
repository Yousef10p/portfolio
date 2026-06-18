import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { me } from '../../data/content';

export default function Footer() {
  return (
    <footer style={{borderTop:'1px solid var(--border)',padding:'32px 24px',background:'var(--bg-base)'}}>
      <div style={{maxWidth:960,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:16}}>
        <div>
          <p style={{fontFamily:'Space Grotesk,sans-serif',fontWeight:700,fontSize:16,background:`linear-gradient(135deg,var(--gradient-from),var(--gradient-to))`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',marginBottom:2}}>&lt;YA /&gt;</p>
          <p style={{color:'var(--text-faint)',fontSize:12}}>© {new Date().getFullYear()} {me.name}</p>
        </div>
        <div style={{display:'flex',gap:10}}>
          {[{icon:FiGithub,href:me.github,label:'GitHub'},{icon:FiLinkedin,href:me.linkedin,label:'LinkedIn'},{icon:FiMail,href:`mailto:${me.email}`,label:'Email'}].map(({icon:Icon,href,label})=>(
            <a key={label} href={href} target={label!=='Email'?'_blank':undefined} rel="noopener noreferrer" aria-label={label}
              style={{width:36,height:36,borderRadius:8,background:'var(--bg-card)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-muted)',textDecoration:'none'}}>
              <Icon size={15}/>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
