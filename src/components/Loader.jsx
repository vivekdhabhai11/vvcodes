import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import './Loader.css'

const LETTERS = 'VV.CODES'.split('')

export default function Loader({ onComplete }) {
  const rootRef = useRef(null)
  const pctRef = useRef(null)
  const barRef = useRef(null)

  useGSAP(
    () => {
      const counter = { value: 0 }

      const tl = gsap.timeline({ onComplete })

      tl.from('[data-letter]', {
        yPercent: 120,
        rotateX: -70,
        opacity: 0,
        stagger: 0.07,
        duration: 1.1,
        ease: 'expo.out',
      })
        .to(
          counter,
          {
            value: 100,
            duration: 2.1,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (pctRef.current) {
                pctRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0')
              }
            },
          },
          0.2,
        )
        .to(barRef.current, { scaleX: 1, duration: 2.1, ease: 'power2.inOut' }, 0.2)
        .to('.loader-meta', { opacity: 0, y: -12, duration: 0.5, ease: 'power2.in' }, '+=0.25')
        .to('[data-letter]', { color: '#4d9bff', stagger: 0.03, duration: 0.3 }, '<')
        .to(
          rootRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' },
          '+=0.15',
        )
    },
    { scope: rootRef },
  )

  return (
    <div className="loader" ref={rootRef} role="status" aria-live="polite" aria-label="Loading VV.CODES">
      <div className="loader-glow" aria-hidden="true" />
      <div className="loader-inner">
        <h1 className="loader-logo" aria-hidden="true">
          {LETTERS.map((ch, i) => (
            <span className="loader-letter" data-letter key={`${ch}-${i}`}>
              {ch}
            </span>
          ))}
        </h1>

        <div className="loader-meta">
          <span className="loader-label">Loading experience</span>
          <span className="loader-percent">
            <span ref={pctRef}>000</span>
            <span className="loader-unit">%</span>
          </span>
        </div>

        <div className="loader-track" aria-hidden="true">
          <span className="loader-bar" ref={barRef} />
        </div>
      </div>
    </div>
  )
}
