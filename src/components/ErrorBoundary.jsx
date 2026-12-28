import { Component } from 'react'

/**
 * Catches WebGL / render failures in the 3D scene so the rest of the site
 * keeps working. Shows the supplied fallback instead of crashing the page.
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) console.warn('3D scene unavailable:', error)
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null
    return this.props.children
  }
}
