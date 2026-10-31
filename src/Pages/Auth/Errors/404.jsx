import { Link } from "react-router-dom";

export default function Err404() {
  return (
    <main className="error-page-shell">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.22),_transparent_38%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_35%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl items-center justify-center">
        <div className="error-panel">
          <div className="grid items-center gap-8 p-6 sm:p-8 md:grid-cols-2 md:p-12">
            <div className="space-y-6">
              <span className="error-badge border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                Error 404
              </span>

              <div>
                <h1 className="error-title text-cyan-300">404</h1>
                <h2 className="error-heading">Looks like you’re lost</h2>
              </div>

              <p className="error-copy">
                The page you are looking for does not exist or may have been moved.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/" className="error-link-primary bg-gradient-to-r from-cyan-400 to-blue-500">
                  Go to Home
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

              <div className="error-figure">
                <div className="space-y-4 text-center">
                  <div className="error-status text-cyan-300">4</div>
                  <div className="flex items-center justify-center gap-3 text-5xl font-black text-cyan-300 sm:text-6xl">
                    <span>0</span>
                    <span className="text-white">4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
