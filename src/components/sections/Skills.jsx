import { motion } from 'framer-motion';
import {
  SiPython, SiJavascript, SiMysql, SiSharp, SiCplusplus,
  SiPytorch, SiTensorflow, SiHuggingface, SiNumpy, SiScikitlearn, SiLangchain,
} from 'react-icons/si';
import {
  FiZap, FiDatabase, FiTerminal, FiCpu, FiActivity, FiLayers, FiBarChart2,
} from 'react-icons/fi';
import { DiJava } from 'react-icons/di';
import { SectionHeading } from '../ui';
import { skillGroups } from '../../data/content';

const ICON_MAP = {
  // Languages
  'Python':             { Icon: SiPython,       color: '#3776AB' },
  'JavaScript':         { Icon: SiJavascript,   color: '#F7DF1E' },
  'SQL':                { Icon: SiMysql,        color: '#4479A1' },
  'C#':                 { Icon: SiSharp,        color: '#68b34b' },
  'Java':               { Icon: DiJava,         color: '#f89820' },
  'C++':                { Icon: SiCplusplus,    color: '#659BD3' },
  // AI & Data
  'Machine Learning':   { Icon: FiActivity,     color: '#818cf8' },
  'Deep Learning':      { Icon: FiLayers,       color: '#a78bfa' },
  'Generative AI':      { Icon: FiZap,          color: '#fbbf24' },
  'Agentic AI':         { Icon: FiCpu,          color: '#34d399' },
  'Data Analysis':      { Icon: FiBarChart2,    color: '#38bdf8' },
  'Prompt Engineering': { Icon: FiTerminal,     color: '#94a3b8' },
  // Tools & Frameworks
  'LangChain':          { Icon: SiLangchain,    color: '#34d399' },
  'PyTorch':            { Icon: SiPytorch,      color: '#EE4C2C' },
  'TensorFlow/Keras':   { Icon: SiTensorflow,   color: '#FF6F00' },
  'Hugging Face':       { Icon: SiHuggingface,  color: '#FFD21F' },
  'NumPy / Pandas':     { Icon: SiNumpy,        color: '#4DABCF' },
  'Scikit-Learn':       { Icon: SiScikitlearn,  color: '#F7931E' },
};

function SkillChip({ name, delay }) {
  const meta = ICON_MAP[name] ?? { Icon: null, color: '#64748b' };
  const { Icon, color } = meta;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.88 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-16px' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay }}
      whileHover={{ y: -3, scale: 1.06 }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = `${color}55`;
        e.currentTarget.style.background = `${color}10`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.background = 'var(--bg-card)';
      }}
      style={{
        flex: '1 1 88px',
        minWidth: 88,
        maxWidth: 120,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        padding: '16px 10px 14px',
        borderRadius: 12,
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        cursor: 'default',
        transition: 'border-color 0.2s, background 0.2s, transform 0.2s',
        userSelect: 'none',
      }}
    >
      {Icon
        ? <Icon size={28} style={{ color, flexShrink: 0 }} />
        : <span style={{ fontSize: 22 }}>⚙️</span>
      }
      <span style={{
        fontSize: 10.5,
        color: 'var(--text-secondary)',
        fontFamily: 'monospace',
        textAlign: 'center',
        lineHeight: 1.35,
        wordBreak: 'break-word',
      }}>
        {name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '80px 0', background: 'var(--bg-alt)' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px' }}>
        <SectionHeading label="// skills" title="What I Work With" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {skillGroups.map((g, gi) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: gi * 0.1 }}
              style={{
                background: 'var(--bg-base)',
                border: '1px solid var(--border)',
                borderTop: `3px solid ${g.color}`,
                borderRadius: 16,
                padding: '22px 22px 18px',
              }}
            >
              <p style={{
                color: g.color,
                fontSize: 10,
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                {g.label}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {g.skills.map((s, si) => (
                  <SkillChip key={s.name} name={s.name} delay={gi * 0.05 + si * 0.04} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
