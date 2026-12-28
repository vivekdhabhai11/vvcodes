import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import SplitText from './SplitText'
import { skillGroups } from '../data/content'
import { revealSplitWords, revealChildren } from '../animations/reveal'
import './Skills.css'

const LEVEL_LABELS = { 1: 'Working', 2: 'Confident', 3: 'Daily driver' }

const R = 18
const CIRC = 2 * Math.PI * R
const SEG_GAP = 7 // gap between the three arcs, in SVG units (used for arc length)

/** Three glowing arcs: filled arcs = experience level. */
function SignalRing({ level }) {
  const arc = CIRC / 3 - SEG_GAP
  return (
    <svg className="signal-ring" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          className={`signal-seg ${i < level ? 'is-on' : ''}`}
          cx="22"
          cy="22"
          r={R}
          strokeDasharray={`${arc} ${CIRC}`}
          transform={`rotate(${i * 120 - 84} 22 22)`}
        />
      ))}
    </svg>
  )
}

export default function Skills() {
  const ref = useRef(null)

  useGSAP(
    () => {
      revealSplitWords(ref.current, '.skills-heading')
      revealChildren('.skill-group', '.skills-grid', { y: 60, stagger: 0.14, duration: 1.1, start: 'top 82%' })
      gsap.from('.signal-seg.is-on', {
        opacity: 0,
        duration: 0.8,
        stagger: { each: 0.08, from: 'start' },
        ease: 'power2.out',
        scrollTrigger: { trigger: '.skills-grid', start: 'top 75%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="skills-halo" data-parallax="70" aria-hidden="true" />

      <div className="container">
        <header className="skills-head">
          <span className="eyebrow">Capabilities</span>
          <h2 className="display skills-heading">
            <SplitText lines={['Skills &', 'tooling.']} as="span" />
          </h2>
          <p className="skills-lede">
            A focused stack for building fast, expressive interfaces, from pixel-precise layout to real-time 3D.
          </p>
        </header>

        <ul className="signal-legend" aria-label="Experience scale">
          {[3, 2, 1].map((lvl) => (
            <li key={lvl}>
              <SignalRing level={lvl} />
              <span>{LEVEL_LABELS[lvl]}</span>
            </li>
          ))}
        </ul>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <section className="glass skill-group" key={group.id} aria-labelledby={`skill-${group.id}`}>
              <header className="skill-group-head">
                <h3 id={`skill-${group.id}`} className="skill-group-title">
                  {group.title}
                </h3>
                <p className="skill-group-summary">{group.summary}</p>
              </header>

              <ul className="skill-list">
                {group.items.map((item) => (
                  <li className="skill-row" key={item.name}>
                    <SignalRing level={item.level} />
                    <div className="skill-text">
                      <div className="skill-title-row">
                        <span className="skill-name">{item.name}</span>
                        <span className="skill-level">{LEVEL_LABELS[item.level]}</span>
                      </div>
                      <span className="skill-note">{item.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
