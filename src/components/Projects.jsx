
import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '../lib/gsap'
import SplitText from './SplitText'
import ProjectCard from './ProjectCard'
import { projects as fallbackProjects } from '../data/content'
import { api } from '../lib/api'
import { revealSplitWords, revealChildren } from '../animations/reveal'
import './Projects.css'

export default function Projects() {
  const ref = useRef(null)
  const [projects, setProjects] = useState(fallbackProjects)

  useEffect(() => {
    api('/projects')
      .then((items) => {
        if (items.length) {
          setProjects(
            items.map((p, i) => ({
              ...p,
              id: p._id || p.id || String(i),
              link: p.liveUrl || p.sourceUrl || '#',
              scene: p.scene || 'product',
              hue: p.hue || '#4d9bff',
            }))
          )
        }
      })
      .catch(() => {})
  }, [])

  useGSAP(
    () => {
      revealSplitWords(ref.current, '.projects-heading')
      revealChildren('[data-project]', '.projects-grid', {
        y: 110,
        stagger: 0.14,
        duration: 1.4,
        start: 'top 82%',
      })
    },
    { scope: ref },
  )

  return (
    <section id="projects" className="section projects" ref={ref}>
      <div className="projects-glow" data-parallax="90" aria-hidden="true" />

      <div className="container">
        <header className="projects-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="display projects-heading">
            <SplitText lines={['Projects that', 'move people.']} as="span" />
          </h2>
          <p className="projects-lede">
            Four case studies, four distinct visual languages: each built around the idea it was designed to express.
          </p>
        </header>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

