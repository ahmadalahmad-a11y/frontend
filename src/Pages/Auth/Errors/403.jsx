import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faHouse,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";

export default function Err403({ role }) {
  const destination = role === "1996" ? "/dashboard/writer" : "/";
  const label =
    role === "1996" ? "الانتقال إلى صفحة الكاتب" : "العودة إلى الرئيسية";

  return (
    <main className="error-page-shell" dir="rtl">
      <div aria-hidden="true" className="auth-ambient-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 h-[28rem] w-[28rem] rounded-full bg-rose-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-[26rem] w-[26rem] rounded-full bg-amber-400/15 blur-3xl"
      />

      <div className="error-panel border-rose-500/20">
        <div className="error-grid">
          <div className="error-content">
            <span className="error-badge border-rose-400/30 bg-rose-500/10 text-rose-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
              وصول مقيّد • 403
            </span>

            <div>
              <h1 className="error-title bg-gradient-to-l from-rose-300 via-orange-200 to-amber-200">
                403
              </h1>
              <h2 className="error-heading">ليس لديك صلاحية للوصول إلى هنا</h2>
            </div>

            <p className="error-copy">
              عذراً، حسابك لا يمتلك الأذونات المطلوبة لفتح هذه الصفحة. يرجى
              التحقق من صلاحياتك أو العودة إلى المسار المخصص لك.
            </p>

            <div className="pt-2">
              <Link
                className="error-link-primary bg-gradient-to-l from-rose-600 to-orange-500 shadow-rose-500/25"
                to={destination}
              >
                <FontAwesomeIcon aria-hidden="true" icon={faHouse} />
                <span>{label}</span>
                <FontAwesomeIcon aria-hidden="true" icon={faArrowLeft} />
              </Link>
            </div>
          </div>

          <div className="error-figure-wrap">
            <div className="error-figure border-rose-500/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-48 w-48 rounded-full bg-rose-500/20 blur-3xl"
              />
              <span aria-hidden="true" className="error-figure-ring" />
              <span aria-hidden="true" className="error-figure-ring-outer" />

              <div className="error-figure-float">
                <div className="error-figure-icon text-rose-300">
                  <FontAwesomeIcon aria-hidden="true" icon={faShieldHalved} />
                </div>
                <div className="error-status text-white" dir="ltr">
                  <span className="text-rose-300">4</span>
                  <span className="text-amber-300">0</span>
                  <span className="text-rose-300">3</span>
                </div>
                <p className="text-xs font-medium text-slate-400">
                  منطقة محمية بصلاحيات خاصة
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
