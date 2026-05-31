import { Component, type ReactNode, type ErrorInfo } from 'react';
import { RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
  /** Custom fallback UI. Receives error + reset callback. */
  fallback?: (error: Error, reset: () => void) => ReactNode;
  /** Called when an error is caught (e.g. log to Sentry). */
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface State {
  error: Error | null;
}

/**
 * Class-based error boundary (required by React — hooks can't catch errors).
 * Wrap route segments so one broken page doesn't crash the entire app.
 *
 * Usage:
 *   <ErrorBoundary>
 *     <SomePage />
 *   </ErrorBoundary>
 *
 *   // Custom fallback:
 *   <ErrorBoundary fallback={(err, reset) => <MyFallback error={err} onReset={reset} />}>
 *     ...
 *   </ErrorBoundary>
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
    // TODO: forward to Sentry / Firebase Crashlytics
    // Sentry.captureException(error, { extra: { componentStack: info.componentStack } });
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(error, this.reset);
    return <DefaultFallback error={error} onReset={this.reset}/>;
  }
}

// ── Default fallback UI ──────────────────────────────────────────────────────

function DefaultFallback({ error, onReset }: { error: Error; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
      <p className="text-6xl mb-4">⚠️</p>
      <h2 className="font-display text-2xl text-navy-dark mb-2">Something went wrong</h2>
      <p className="text-sm text-gray-500 mb-6 max-w-xs">
        The app hit an unexpected error. You can try refreshing this section or go back to the home screen.
      </p>

      {/* Error details (dev only) */}
      {import.meta.env.DEV && (
        <details className="mb-6 w-full max-w-sm text-left">
          <summary className="text-xs text-gray-400 cursor-pointer hover:text-gray-600 mb-1">
            Error details (dev)
          </summary>
          <pre className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-red-600 overflow-auto max-h-40 whitespace-pre-wrap">
            {error.message}
            {'\n\n'}
            {error.stack}
          </pre>
        </details>
      )}

      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-navy-dark text-white text-sm rounded-xl hover:bg-violet transition-all"
        >
          <RefreshCw size={15}/> Try again
        </button>
        <a
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-xl hover:bg-gray-200 transition-all"
        >
          <Home size={15}/> Go home
        </a>
      </div>
    </div>
  );
}
