import { Component } from "react";
import { AlertTriangle, ArrowLeft } from "lucide-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Route render error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-mesh px-4 py-10 text-cream sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-[32px] border border-white/10 bg-white/8 p-8 text-center shadow-panel backdrop-blur-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-ink">
              <AlertTriangle size={24} />
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.28em] text-gold">Render Recovery</p>
            <h1 className="mt-3 font-display text-4xl text-cream">This view hit a temporary UI error.</h1>
            <p className="mt-4 text-sm leading-7 text-cream/72">
              The page did not load safely, so Populens switched to a protected fallback instead of leaving a blank
              screen.
            </p>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <ArrowLeft size={16} />
              Go Back
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
