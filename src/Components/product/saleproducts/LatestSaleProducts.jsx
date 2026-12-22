import { useEffect, useState } from "react";
import { Axios } from "../../../Api/axios";
import { LatestSale } from "../../../Api/Api";
import ProductCart from "../saleproducts/ProductCard";

export default function LatestSaleProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    Axios.get(`/${LatestSale}`)
      .then(({ data }) => {
        const latestProducts = Array.isArray(data) ? data : data?.data;
        if (!Array.isArray(latestProducts)) {
          throw new Error("Unexpected latest sale response");
        }
        if (active) setProducts(latestProducts);
        console.log(data);
      })
      .catch((requestError) => {
        console.error("Failed to load latest sale products:", requestError);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div aria-busy="true" className="latest-products-grid" role="status">
        {Array.from({ length: 3 }, (_, index) => (
          <div aria-hidden="true" className="top-rated-skeleton" key={index}>
            <span className="top-rated-skeleton-image" />
            <span className="top-rated-skeleton-content">
              <span />
              <span />
              <span />
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="latest-products-message latest-products-error"
        role="alert"
      >
        تعذر تحميل العروض حالياً. يرجى المحاولة لاحقاً.
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="latest-products-message" role="status">
        لا توجد عروض متاحة حالياً.
      </div>
    );
  }

  return (
    <div className="latest-products-grid">
      {products.map((product) => (
        <ProductCart key={product.id} product={product} />
      ))}
    </div>
  );
}
