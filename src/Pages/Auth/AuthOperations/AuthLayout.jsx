import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleExclamation,
  faCrown,
  faShieldHalved,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import logo from "../../../assets/images/Logo.png";
import google from "../../../assets/Icons/google-icon.avif";
import Loading from "../../../Components/Loading";

const DEFAULT_FEATURES = [
  { icon: faCrown, text: "منتجات أصلية منتقاة بأعلى معايير الجودة" },
  { icon: faTruckFast, text: "شحن سريع ومؤمّن حتى باب منزلك" },
  { icon: faShieldHalved, text: "دفع إلكتروني آمن وحماية كاملة للبيانات" },
];

export default function AuthLayout({
  loading,
  eyebrow,
  title,
  subtitle,
  error,
  googleLabel,
  dividerText,
  switchPrompt,
  switchLinkText,
  switchTo,
  showcaseBadge,
  showcaseTitle,
  showcaseSubtitle,
  features = DEFAULT_FEATURES,
  children,
}) {
  return (
    <>
      {loading && <Loading />}
      <div className="auth-page-shell" dir="rtl">
        <div aria-hidden="true" className="auth-ambient-grid" />
        <div aria-hidden="true" className="auth-ambient-orb-primary" />
        <div aria-hidden="true" className="auth-ambient-orb-accent" />

        <div className="auth-card">
          <div className="auth-form-pane">
            <div className="auth-topbar">
              <Link aria-label="الرئيسية" className="auth-brand-link" to="/">
                <img alt="شعار المتجر" className="auth-brand-logo" src={logo} />
              </Link>
              <Link className="auth-back-link" to="/">
                <FontAwesomeIcon aria-hidden="true" icon={faArrowRight} />
                <span>العودة للمتجر</span>
              </Link>
            </div>

            <div className="auth-header">
              <span className="auth-eyebrow">
                <FontAwesomeIcon aria-hidden="true" icon={faCrown} />
                {eyebrow}
              </span>
              <h1 className="auth-title">{title}</h1>
              <p className="auth-subtitle">{subtitle}</p>
            </div>

            {error && (
              <div className="auth-error-alert" role="alert">
                <FontAwesomeIcon
                  aria-hidden="true"
                  className="shrink-0 text-rose-500"
                  icon={faCircleExclamation}
                />
                <span>{error}</span>
              </div>
            )}

            {children}

            <div className="auth-divider">
              <div className="auth-divider-line" />
              <span className="auth-divider-text">{dividerText}</span>
            </div>

            <a
              className="auth-btn-google"
              href="http://127.0.0.1:8000/login-google"
            >
              <img
                alt="Google"
                className="h-5 w-5 object-contain"
                src={google}
              />
              <span>{googleLabel}</span>
            </a>

            <p className="auth-switch-text">
              {switchPrompt}{" "}
              <Link className="auth-switch-link" to={switchTo}>
                {switchLinkText}
              </Link>
            </p>
          </div>

          <aside className="auth-showcase-pane">
            <div aria-hidden="true" className="auth-showcase-glow" />
            <div aria-hidden="true" className="auth-showcase-glow-bottom" />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="auth-showcase-badge">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-amber-300" />
                  {showcaseBadge}
                </div>
                <h2 className="auth-showcase-title">{showcaseTitle}</h2>
                <p className="auth-showcase-subtitle">{showcaseSubtitle}</p>
              </div>

              <div>
                <div className="auth-showcase-features">
                  {features.map((item) => (
                    <div className="showcase-feature-item" key={item.text}>
                      <div className="showcase-feature-icon">
                        <FontAwesomeIcon aria-hidden="true" icon={item.icon} />
                      </div>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>

                <div className="auth-showcase-stats">
                  <div>
                    <div className="auth-showcase-stat-value">+10K</div>
                    <div className="auth-showcase-stat-label">منتج أصلي</div>
                  </div>
                  <div>
                    <div className="auth-showcase-stat-value">4.9 ★</div>
                    <div className="auth-showcase-stat-label">تقييم العملاء</div>
                  </div>
                  <div>
                    <div className="auth-showcase-stat-value">24/7</div>
                    <div className="auth-showcase-stat-label">دعم فوري</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

