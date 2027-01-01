import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#060d1b] px-6 text-center text-slate-100">
          <h1 className="text-xl font-bold text-[#e8c468]">NS labz.in</h1>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            Something went wrong while loading this view. Please refresh the page.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-[#14b8a6] px-4 py-2 text-xs font-semibold text-[#04111d] hover:bg-[#2dd4bf]"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
