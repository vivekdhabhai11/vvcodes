import { lazy, Suspense, useRef } from 'react'
import { useTilt } from '../hooks/useTilt'
import Icon from './Icons'

// Each project's 3D scene is code-split and only mounted when the card is near the viewport.
const ProjectVisual = lazy(() => import('./ProjectVisual'))

export default function ProjectCard({ project }) {
  const ref = useRef(null)
  const hoverRef = useRef(false) // read by the 3D scene every frame, so hover never re-renders React
  useTilt(ref, 7)

  return (
    <article
      className="project-card glass"
      ref={ref}
      data-project
      onPointerEnter={() => (hoverRef.current = true)}
      onPointerLeave={() => (hoverRef.current = false)}
    >
      <div className="tilt-glare" aria-hidden="true" />

      <div className="project-media" style={{ '--hue': project.hue }}>
        <Suspense
          fallback={
            <div className="project-visual-fallback" aria-hidden="true">
              <span className="project-orb" />
            </div>
          }
        >
          <ProjectVisual scene={project.scene} hoverRef={hoverRef} hue={project.hue} />
        </Suspense>

        <span className="project-index" aria-hidden="true">
          {project.id}
        </span>
        <span className="project-year" aria-label={`Year ${project.year}`}>
          {project.year}
        </span>
      </div>

      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3 className="project-title display">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <ul className="tag-list" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <li className="tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="project-foot">
        <span className="project-role">{project.role}</span>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
          aria-label={`View ${project.title} project`}
        >
          <span>View project</span>
          <Icon name="arrow" size={16} className="arrow" />
        </a>
      </div>
    </article>
  )
}
