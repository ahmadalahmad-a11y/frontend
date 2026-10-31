import { Link } from "react-router-dom";

export default function Err403({ role }) {
  const destination = role === "1996" ? "/dashboard/writer" : "/";
  const label = role === "1996" ? "Go To Writer Page" : "Go To Home Page";

  return (
    <main className="error-page-shell">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(239,68,68,0.2),_transparent_36%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(251,146,60,0.15),_transparent_30%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-5xl items-center justify-center">
        <div className="error-panel max-w-xl border-red-500/20 bg-slate-900/80 p-6 sm:p-10">
          <div className="space-y-6 text-left">
            <span className="error-badge border-red-400/30 bg-red-500/10 text-red-300">
              Access denied
            </span>

            <div>
              <h1 className="error-title text-red-300">403</h1>
              <p className="error-heading mt-4 text-red-100">You do not have permission to access this page.</p>
            </div>

            <p className="error-copy max-w-md">
              Please check your account access or return to a safe part of the application.
            </p>

            <Link
              to={destination}
              className="error-link-primary bg-gradient-to-r from-red-500 to-orange-400 text-white shadow-red-500/20"
            >
              {label}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
