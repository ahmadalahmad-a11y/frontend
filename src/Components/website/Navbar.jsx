import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBagShopping,
  faLayerGroup,
  faMagnifyingGlass,
  faTag,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { Link, Outlet } from "react-router-dom";
import { CAT } from "../../Api/Api";
import { Axios } from "../../Api/axios";
import logo from "../../assets/images/Logo.png";

export default function Navbar() {
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState(false);

  useEffect(() => {
    let active = true;

    Axios.get(`/${CAT}`)
      .then(({ data }) => {
        const allCategories = Array.isArray(data) ? data : data?.data;
        if (!Array.isArray(allCategories)) {
          throw new Error("Unexpected categories response");
        }
        if (active) setCategories(allCategories.slice(-5));
      })
      .catch((error) => {
        console.error("Failed to load navbar categories:", error);
        if (active) setCategoriesError(true);
      })
      .finally(() => {
        if (active) setCategoriesLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);
 

  return (
    <>
      <header className="store-header" dir="rtl">
        <div className="store-header-main">
          <div className="store-header-inner">
            <Link
              aria-label="متجرنا - الرئيسية"
              className="store-logo"
              to="/"
            >
              <img src={logo} alt="E-Commerce" />
            </Link>

            <label className="store-search">
              <FontAwesomeIcon
                aria-hidden="true"
                className="store-search-icon"
                icon={faMagnifyingGlass}
              />
              <input
                aria-label="ابحث في المتجر"
                className="store-search-input"
                placeholder="ابحث عن شيء تحبه..."
                type="search"
              />
              <span className="store-search-submit">بحث</span>
            </label>

            <div className="store-header-actions" aria-label="روابط المتجر">
              <Link
                aria-label="الحساب"
                className="store-header-icon"
                to="/login"
                title="الحساب"
              >
                <FontAwesomeIcon aria-hidden="true" icon={faUser} />
              </Link>
              <Link
                aria-label="تصفح المجموعات"
                className="store-header-icon store-bag-icon"
                to="/#collections"
                title="تصفح المجموعات"
              >
                <FontAwesomeIcon aria-hidden="true" icon={faBagShopping} />
              </Link>
            </div>
          </div>
        </div>

        <nav aria-label="التنقل الرئيسي" className="store-nav-wrap">
     
          <div aria-label="أحدث التصنيفات" className="store-category-nav-wrap">
            <div className="store-category-nav">
              <span className="store-category-nav-label">
                <FontAwesomeIcon aria-hidden="true" icon={faLayerGroup} />
                تصفح التصنيفات
              </span>
              {categoriesLoading ? (
                <span className="store-category-nav-status" role="status">
                  جاري تحميل التصنيفات...
                </span>
              ) : categoriesError ? (
                <span className="store-category-nav-status" role="status">
                  تعذر تحميل التصنيفات
                </span>
              ) : categories.length ? (
                <div className="store-category-nav-list">
                  {categories.map((category) => (
                    <span className="store-category-nav-item" key={category.id}>
                      <FontAwesomeIcon aria-hidden="true" icon={faTag} />
                      <span>{category.title}</span>
                    </span>
                  ))}
                </div>
              ) : (
                <span className="store-category-nav-status" role="status">
                  لا توجد تصنيفات حالياً
                </span>
              )}
              <Link className="store-all-categories-link" to="/categories">
                جميع التصنيفات
                <FontAwesomeIcon aria-hidden="true" icon={faArrowLeft} />
              </Link>
            </div>
          </div>
        </nav>
      </header>
      <Outlet />
    </>
  );
}
