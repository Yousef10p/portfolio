import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';

const links = ['About','Skills','Projects','Experience','Education','Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(()=>{
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, {passive:true});
    return ()=>window.removeEventListener('scroll', fn);
  },[]);

  const go = id => { setOpen(false); document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'}); };

  return (
    <nav style={{
      position:'fixed',top:0,left:0,right:0,zIndex:50,
      background: scrolled ? 'var(--nav-scrolled)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition:'all 0.3s',
    }}>
      <div style={{maxWidth:960,margin:'0 auto',padding:'0 24px',height:60,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
          style={{fontFamily:'Space Grotesk, sans-serif',fontWeight:700,fontSize:18,background:`linear-gradient(135deg,var(--gradient-from),var(--gradient-to))`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',border:'none',cursor:'pointer'}}>
          &lt;YA /&gt;
        </button>

        {/* Desktop nav */}
        <div style={{display:'flex',alignItems:'center',gap:4}} className="hidden md:flex">
          {links.map(l=>(
            <button key={l} onClick={()=>go(l)}
              style={{padding:'6px 14px',borderRadius:8,border:'none',background:'transparent',color:'var(--text-nav)',fontSize:13,cursor:'pointer',fontWeight:500}}>
              {l}
            </button>
          ))}

          {/* Theme toggle */}
          <button onClick={toggleTheme} aria-label="Toggle theme"
            style={{marginLeft:8,width:36,height:36,borderRadius:8,border:'1px solid var(--border)',background:'var(--bg-card)',color:'var(--text-nav)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',transition:'all 0.2s'}}>
            {theme === 'dark' ? <FiSun size={15}/> : <FiMoon size={15}/>}
          </button>
        </div>

        {/* Mobile: hamburger */}
        <div className="md:hidden">
          <button onClick={()=>setOpen(!open)}
            style={{background:'none',border:'none',color:'var(--text-nav)',cursor:'pointer',padding:4}}>
            {open ? <FiX size={20}/> : <FiMenu size={20}/>}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{background:'var(--nav-mobile)',borderBottom:'1px solid var(--border)',padding:'8px 24px 16px'}}>
          {links.map(l=>(
            <button key={l} onClick={()=>go(l)}
              style={{display:'block',width:'100%',textAlign:'left',padding:'10px 12px',color:'var(--text-mono)',fontSize:14,background:'none',border:'none',cursor:'pointer'}}>
              {l}
            </button>
          ))}
          <div style={{borderTop:'1px solid var(--border)',marginTop:8,paddingTop:12}}>
            <button onClick={toggleTheme} aria-label="Toggle theme"
              style={{display:'flex',alignItems:'center',gap:8,padding:'10px 12px',color:'var(--text-nav)',fontSize:13,background:'none',border:'none',cursor:'pointer'}}>
              {theme === 'dark' ? <FiSun size={14}/> : <FiMoon size={14}/>}
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
