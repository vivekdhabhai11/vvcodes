import { useRef } from 'react'
import { useGSAP } from '../lib/gsap'
import { revealSplitWords, revealChildren, countUp } from '../animations/reveal'
import SplitText from './SplitText'
import { aboutCopy } from '../data/content'
import './About.css'

const studioCode = [
  { text: 'const studio = {', cls: 'code-key' },
  { text: '  name: "VV.CODES",', cls: 'code-val' },
  { text: '  craft: ["WebGL", "GSAP", "React"],', cls: 'code-val' },
  { text: '  focus: "motion + 3D + performance",', cls: 'code-val' },
  { text: '  mission: "Beyond ordinary code",', cls: 'code-val' },
  { text: '  status: "building the future",', cls: 'code-val' },
  { text: '};', cls: 'code-key' },
]

export default function About() {
  const ref = useRef(null)

  useGSAP(
    () => {
      revealSplitWords(ref.current, '.about-heading')
      revealChildren('.about-para', '.about-body', { y: 40, stagger: 0.15, duration: 1, start: 'top 82%' })
      revealChildren('.code-line', '.about-terminal', { y: 0, stagger: 0.12, duration: 0.6, start: 'top 80%' })
      revealChildren('.stat-card', '.stats', { y: 60, stagger: 0.12, duration: 1.1, start: 'top 85%' })
      ref.current.querySelectorAll('[data-count]').forEach((el) => {
        countUp(el, Number(el.dataset.count), { duration: 2.2, start: 'top 90%' })
      })
    },
    { scope: ref },
  )

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="about-orb" data-parallax="110" aria-hidden="true" />

      <div className="container about-grid">
        <div className="about-left">
          <span className="eyebrow">About the studio</span>
          <h2 className="display about-heading">
            <SplitText lines={aboutCopy.heading} as="span" />
          </h2>

          <div className="about-body">
            {aboutCopy.paragraphs.map((p) => (
              <p className="about-para" key={p.slice(0, 24)}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="about-right">
          <div className="glass about-terminal" aria-hidden="true">
            <div className="terminal-bar">
              <span />
              <span />
              <span />
              <p>studio.config.js</p>
            </div>
            <pre className="terminal-code">
              {studioCode.map((line) => (
                <span className={`code-line ${line.cls}`} key={line.text}>
                  {line.text}
                </span>
              ))}
            </pre>
          </div>
        </div>
      </div>

      <div className="container stats">
        {aboutCopy.stats.map((stat) => (
          <div className="glass stat-card" key={stat.label}>
            <div className="stat-value display silver-text">
              <span data-count={stat.value}>0</span>
              <span className="stat-suffix">{stat.suffix}</span>
            </div>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
