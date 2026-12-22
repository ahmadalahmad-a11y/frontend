import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { CAT } from "../../../Api/Api";
import { Axios } from "../../../Api/axios";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    Axios.get(`/${CAT}`)
      .then(({ data }) => {
        const allCategories = Array.isArray(data) ? data : data?.data;
        if (!Array.isArray(allCategories)) {
          throw new Error("Unexpected categories response");
        }
        if (active) setCategories(allCategories);
      })
      .catch((requestError) => {
        console.error("Failed to load categories page:", requestError);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="categories-page" dir="rtl">
      <div className="home-container">
        <div className="categories-page-heading">
          <div>
            <span className="store-eyebrow">اكتشف ما يناسبك</span>
            <h1 className="categories-page-title">جميع التصنيفات</h1>
            <p className="categories-page-subtitle">
              تصفح مجموعتنا الكاملة واعثر على ما تبحث عنه بسهولة.
            </p>
          </div>
          <Link className="categories-back-link" to="/">
            <FontAwesomeIcon aria-hidden="true" icon={faArrowLeft} />
            العودة للرئيسية
          </Link>
        </div>

        {loading ? (
          <div className="categories-message" role="status">
            <span aria-hidden="true" className="categories-loading-indicator" />
            جاري تحميل التصنيفات...
          </div>
        ) : error ? (
          <div className="categories-message categories-message-error" role="alert">
            تعذر تحميل التصنيفات. يرجى المحاولة لاحقاً.
          </div>
        ) : categories.length === 0 ? (
          <div className="categories-message">
            <FontAwesomeIcon aria-hidden="true" icon={faLayerGroup} />
            لا توجد تصنيفات لعرضها حالياً.
          </div>
        ) : (
          <>
            <p className="categories-result-count">
              <span>{categories.length}</span>
              {categories.length === 1 ? "تصنيف متاح" : "تصنيفات متاحة"}
            </p>
            <div className="categories-page-grid">
              {categories.map((category, index) => (
                <article className="categories-page-card" key={category.id}>
                  <div className="categories-page-image-wrap">
                    {category.image ? (
                      <img
                        alt={category.title}
                        className="categories-page-image"
                        loading="lazy"
                        src={category.image}
                      />
                    ) : (
                      <span className="categories-page-image-fallback">
                        <FontAwesomeIcon
                          aria-hidden="true"
                          icon={faLayerGroup}
                        />
                      </span>
                    )}
                    <span className="categories-page-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="categories-page-card-content">
                    <h2>{category.title}</h2>
                    <FontAwesomeIcon
                      aria-hidden="true"
                      className="categories-page-card-icon"
                      icon={faArrowLeft}
                    />
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
