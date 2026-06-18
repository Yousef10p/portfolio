import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiCheckCircle } from 'react-icons/fi';
import { SectionHeading } from '../ui';
import { me } from '../../data/content';

const inputStyle = {width:'100%',padding:'10px 14px',borderRadius:10,background:'var(--bg-card)',border:'1px solid var(--border)',color:'var(--text-primary)',fontSize:13,outline:'none',boxSizing:'border-box'};

export default function Contact() {
  const [form,setForm] = useState({name:'',email:'',subject:'',message:''});
  const [sent,setSent] = useState(false);
  const [sending,setSending] = useState(false);
  const onChange = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const onSubmit = e => { e.preventDefault(); setSending(true); setTimeout(()=>{setSent(true);setSending(false);setForm({name:'',email:'',subject:'',message:''});},1500); };

  const links = [
    {icon:FiMail,    label:'Email',    value:me.email,    href:`mailto:${me.email}`,  color:'#38bdf8'},
    {icon:FiPhone,   label:'Phone',    value:me.phone,    href:`tel:${me.phone}`,     color:'#34d399'},
    {icon:FiLinkedin,label:'LinkedIn', value:'LinkedIn',  href:me.linkedin,           color:'#818cf8'},
    {icon:FiGithub,  label:'GitHub',   value:'GitHub',    href:me.github,             color:'#fb923c'},
  ];

  return (
    <section id="contact" style={{padding:'80px 0',background:'var(--bg-alt)'}}>
      <div style={{maxWidth:800,margin:'0 auto',padding:'0 24px'}}>
        <SectionHeading label="// contact" title="Get In Touch" subtitle="Open to opportunities, collaborations, and questions."/>

        <div className="contact-links">
          {links.map((l, i) => { const Icon = l.icon; return (
            <motion.a key={l.label} href={l.href}
              target={l.label==='LinkedIn'||l.label==='GitHub'?'_blank':undefined} rel="noopener noreferrer"
              initial={{opacity:0,y:55,scale:0.93}} whileInView={{opacity:1,y:0,scale:1}}
              viewport={{once:true,margin:'-40px'}} transition={{duration:0.6,ease:[0.22,1,0.36,1],delay:i*0.12}}
              style={{background:'var(--bg-base)',border:'1px solid var(--border)',borderRadius:14,padding:16,textAlign:'center',textDecoration:'none',display:'block'}}>
              <div style={{width:34,height:34,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 8px',background:`${l.color}15`,color:l.color}}><Icon size={16}/></div>
              <div className="c-faint font-mono" style={{fontSize:10,marginBottom:2}}>{l.label}</div>
              <div style={{color:l.color,fontSize:10,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{l.value}</div>
            </motion.a>
          );})}
        </div>

        {/* <div style={{maxWidth:520,margin:'0 auto',background:'var(--bg-base)',border:'1px solid var(--border)',borderRadius:20,padding:28}}>
          {sent?(
            <div style={{textAlign:'center',padding:'40px 0'}}>
              <FiCheckCircle size={40} className="c-success" style={{margin:'0 auto 16px',display:'block'}}/>
              <h4 className="c-primary" style={{fontFamily:'Space Grotesk,sans-serif',fontWeight:700,fontSize:18,marginBottom:8}}>Message Sent!</h4>
              <p className="c-muted" style={{fontSize:13,marginBottom:20}}>I'll get back to you within 24 hours.</p>
              <button onClick={()=>setSent(false)} className="c-accent font-mono" style={{fontSize:13,background:'none',border:'none',cursor:'pointer'}}>Send another →</button>
            </div>
          ):(
            <form onSubmit={onSubmit} style={{display:'flex',flexDirection:'column',gap:14}}>
              <div className="form-row">
                <div><label className="c-faint font-mono" style={{display:'block',fontSize:11,marginBottom:6}}>Name</label><input name="name" value={form.name} onChange={onChange} required placeholder="Your name" style={inputStyle}/></div>
                <div><label className="c-faint font-mono" style={{display:'block',fontSize:11,marginBottom:6}}>Email</label><input name="email" type="email" value={form.email} onChange={onChange} required placeholder="your@email.com" style={inputStyle}/></div>
              </div>
              <div><label className="c-faint font-mono" style={{display:'block',fontSize:11,marginBottom:6}}>Subject</label><input name="subject" value={form.subject} onChange={onChange} required placeholder="What's this about?" style={inputStyle}/></div>
              <div><label className="c-faint font-mono" style={{display:'block',fontSize:11,marginBottom:6}}>Message</label><textarea name="message" value={form.message} onChange={onChange} required rows={4} placeholder="Tell me about your opportunity or project..." style={{...inputStyle,resize:'none'}}/></div>
              <button type="submit" disabled={sending} style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,padding:'11px 0',borderRadius:10,border:'none',cursor:'pointer',background:'var(--text-accent)',color:'var(--bg-base)',fontWeight:700,fontSize:13,opacity:sending?0.6:1}}>
                {sending?<><div style={{width:14,height:14,border:'2px solid rgba(0,0,0,0.2)',borderTop:'2px solid var(--bg-base)',borderRadius:'50%',animation:'spin 1s linear infinite'}}/>Sending...</>:<><FiSend size={13}/>Send Message</>}
              </button>
            </form>
          )}
        </div> */}
      </div>
    </section>
  );
}
