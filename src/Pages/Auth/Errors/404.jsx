import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCompass,
  faHouse,
} from "@fortawesome/free-solid-svg-icons";

export default function Err404() {
  return (
    <main className="error-page-shell" dir="rtl">
      <div aria-hidden="true" className="auth-ambient-grid" />
      <div aria-hidden="true" className="auth-ambient-orb-primary" />
      <div aria-hidden="true" className="auth-ambient-orb-accent" />

      <div className="error-panel">
        <div className="error-grid">
          <div className="error-content">
            <span className="error-badge border-sky-400/30 bg-sky-500/10 text-sky-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
              خطأ 404 • صفحة غير موجودة
            </span>

            <div>
              <h1 className="error-title bg-gradient-to-l from-sky-300 via-cyan-200 to-amber-200">
                404
              </h1>
              <h2 className="error-heading">يبدو أنك وصلت إلى مسار غير موجود</h2>
            </div>

            <p className="error-copy">
              عذراً، الصفحة التي تبحث عنها غير متوفرة حالياً أو ربما تم نقلها
              إلى رابط آخر داخل المتجر.
            </p>

            <div className="pt-2">
              <Link
                className="error-link-primary bg-gradient-to-l from-sky-600 to-cyan-500 shadow-sky-500/25"
                to="/"
              >
                <FontAwesomeIcon aria-hidden="true" icon={faHouse} />
                <span>العودة إلى الرئيسية</span>
                <FontAwesomeIcon aria-hidden="true" icon={faArrowLeft} />
              </Link>
            </div>
          </div>

          <div className="error-figure-wrap">
            <div className="error-figure">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-48 w-48 rounded-full bg-sky-500/20 blur-3xl"
              />
              <span aria-hidden="true" className="error-figure-ring" />
              <span aria-hidden="true" className="error-figure-ring-outer" />

              <div className="error-figure-float">
                <div className="error-figure-icon text-sky-300">
                  <FontAwesomeIcon aria-hidden="true" icon={faCompass} />
                </div>
                <div className="error-status text-white" dir="ltr">
                  <span className="text-sky-300">4</span>
                  <span className="text-amber-300">0</span>
                  <span className="text-sky-300">4</span>
                </div>
                <p className="text-xs font-medium text-slate-400">
                  الصفحة المطلوبة غير متاحة
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
