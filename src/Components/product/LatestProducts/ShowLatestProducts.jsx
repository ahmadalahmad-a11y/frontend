import { useEffect, useState } from "react";
import { Latest } from "../../../Api/Api";
import { Axios } from "../../../Api/axios";
import LatestProducts from "./LatestProducts";

export function ShowLatestProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    Axios.get(`/${Latest}`)
      .then(({ data }) => {
        const latestProducts = Array.isArray(data) ? data : data?.data;
        if (!Array.isArray(latestProducts)) {
          throw new Error("Unexpected latest products response");
        }
        if (active) setProducts(latestProducts);
      })
      .catch((requestError) => {
        console.error("Failed to load latest products:", requestError);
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
      <div aria-busy="true" className="top-rated-grid" role="status">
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
      <div className="top-rated-message top-rated-error" role="alert">
        تعذر تحميل أحدث المنتجات حالياً. يرجى المحاولة لاحقاً.
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="top-rated-message" role="status">
        لا توجد منتجات حديثة حالياً.
      </div>
    );
  }

  return (
    <div className="top-rated-grid">
      {products.map((product) => (
        <LatestProducts
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}