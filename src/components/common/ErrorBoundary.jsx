import { Component } from 'react'

import ErrorFallback from './ErrorFallback'

/**
 * Menangkap error render di subtree sehingga layout (sidebar/topbar) tetap tampil.
 * `resetKey` (mis. pathname): saat berubah, error otomatis dibersihkan sehingga
 * pindah menu langsung berfungsi lagi tanpa reload.
 */
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info?.componentStack)
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null })
    }
  }

  reset = () => this.setState({ error: null })

  render() {
    const { error } = this.state
    if (error) return <ErrorFallback error={error} onRetry={this.reset} />
    return this.props.children
  }
}
