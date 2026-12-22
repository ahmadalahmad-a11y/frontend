import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBagShopping,
  faLayerGroup,
  faShieldHalved,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import shampooImage from "../../../assets/images/shampoo.png";

const benefits = [
  {
    title: "تصفح أسهل",
    description: "فئات واضحة تساعدك في الوصول لما تبحث عنه.",
    icon: faLayerGroup,
  },
  {
    title: "اختيارات متنوعة",
    description: "منتجات مختلفة لتجد ما يناسب احتياجك.",
    icon: faBagShopping,
  },
  {
    title: "تسوق بثقة",
    description: "تفاصيل واضحة وتجربة بسيطة في كل خطوة.",
    icon: faShieldHalved,
  },
];

export default function Landing() {
  return (
    <main dir="rtl">
      <section aria-labelledby="landing-title" className="landing-hero">
        <div aria-hidden="true" className="landing-hero-decoration" />
        <div className="home-container landing-hero-layout">
          <div className="landing-hero-copy">
            <span className="hero-badge">
              <span aria-hidden="true" className="store-badge-dot" />
              اختيارات أجمل، كل يوم
            </span>
            <h1 className="landing-hero-title" id="landing-title">
              تسوّق ما تحب،
              <br />
              <span>بطريقتك وبكل سهولة.</span>
            </h1>
            <p className="landing-hero-description">
              اكتشف منتجات تلائم يومك، وتصفّح فئات متنوعة لتصل إلى ما تبحث عنه
              بخطوات بسيطة.
            </p>
            <div className="landing-hero-actions">
              <Link className="hero-cta-primary" to="/categories">
                ابدأ التسوق
                <FontAwesomeIcon aria-hidden="true" icon={faArrowLeft} />
              </Link>
              <a className="hero-cta-secondary" href="#latest-products">
                اكتشف أحدث العروض
              </a>
            </div>
            <div className="landing-hero-note">
              <span aria-hidden="true" className="landing-hero-note-icon">
                <FontAwesomeIcon icon={faTruckFast} />
              </span>
              <span>تجربة تسوق سهلة من أول تصفح حتى اختيارك القادم</span>
            </div>
          </div>

          <div aria-hidden="true" className="landing-hero-art">
            <span className="landing-hero-orbit landing-hero-orbit-outer" />
            <span className="landing-hero-orbit landing-hero-orbit-inner" />
            <div className="landing-product-showcase">
              <span className="landing-product-label">اختيار اليوم</span>
              <span className="landing-product-glow" />
              <img src={shampooImage} alt="" />
              <span className="landing-product-caption">
                <strong>تفاصيل صغيرة، فرق أجمل</strong>
                <small>اكتشف ما يناسبك</small>
              </span>
            </div>
            <div className="landing-floating-note">
              <span className="landing-floating-note-icon">
                <FontAwesomeIcon icon={faBagShopping} />
              </span>
              <span>
                <strong>كل ما تحبه</strong>
                <small>في مكان واحد</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="مميزات تجربة التسوق"
        className="home-container landing-benefits"
      >
        {benefits.map((benefit) => (
          <article className="feature-card" key={benefit.title}>
            <span className="feature-icon-wrap">
              <FontAwesomeIcon aria-hidden="true" icon={benefit.icon} />
            </span>
            <div>
              <h2 className="landing-benefit-title">{benefit.title}</h2>
              <p className="landing-benefit-description">
                {benefit.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
