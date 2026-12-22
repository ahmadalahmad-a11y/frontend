

import Landing from "../../../Components/website/landing/Landing";
import LatestSaleProducts from "../../../Components/product/saleproducts/LatestSaleProducts";
import ShowTopRated from "../../../Components/product/toprated/ShowTopRated";
import { ShowLatestProducts } from "../../../Components/product/LatestProducts/ShowLatestProducts";

export default function Home() {
  return (
    <div className="home-shell" dir="rtl">
      <Landing />
      <section aria-labelledby="latest-products-title" className="store-section" id="latest-products">
        <div className="home-container">
          <div className="store-section-heading">
            <div>
              <span className="store-eyebrow">مختارة لك</span>
              <h2 className="section-heading" id="latest-products-title">
                أحدث العروض
              </h2>
              <p className="section-subheading">
                اكتشف المنتجات المميزة المتاحة الآن.
              </p>
            </div>
          </div>
          <LatestSaleProducts />
        </div>
      </section>

      <section
        aria-labelledby="latest-arrivals-title"
        className="store-section latest-arrivals-section"
        id="latest-arrivals"
      >
        <div className="home-container">
          <div className="store-section-heading">
            <div>
              <span className="store-eyebrow">وصل حديثاً</span>
              <h2 className="section-heading" id="latest-arrivals-title">
                أحدث المنتجات
              </h2>
              <p className="section-subheading">
                تعرّف على أحدث إضافاتنا واكتشف ما يناسبك.
              </p>
            </div>
          </div>
          <ShowLatestProducts />
        </div>
      </section>

      <section
        aria-labelledby="top-rated-title"
        className="store-section top-rated-section"
        id="top-rated"
      >
        <div className="home-container">
          <div className="store-section-heading">
            <div>
              <span className="store-eyebrow">الأفضل تقييماً</span>
              <h2 className="section-heading" id="top-rated-title">
                منتجات نالت إعجابكم
              </h2>
              <p className="section-subheading">
                اختيارات مميزة حازت على أعلى تقييم من عملائنا.
              </p>
            </div>
          </div>
          <ShowTopRated />
        </div>
      </section>
    </div>
  );
}
