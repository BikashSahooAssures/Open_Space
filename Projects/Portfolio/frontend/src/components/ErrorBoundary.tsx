import { Component, type ErrorInfo, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio rendering failed', error, info.componentStack);
  }
  render() {
    if (this.state.failed) {
      return <main className="error-page"><h1>Something didn’t load correctly.</h1>
        <p>Please refresh the page to try again.</p>
        <button className="button primary" onClick={() => location.reload()}>Refresh page</button>
      </main>;
    }
    return this.props.children;
  }
}
