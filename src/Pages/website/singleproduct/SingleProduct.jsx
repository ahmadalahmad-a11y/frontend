import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCartShopping,
  faCheck,
  faMinus,
  faPlus,
  faRotateLeft,
  faShieldHalved,
  faStar,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";
import { Axios } from "../../../Api/axios";
import { PRODUCT } from "../../../Api/Api";
import fallbackImage from "../../../assets/images/shampoo.png";

const formatPrice = (value) =>
  new Intl.NumberFormat("ar", { maximumFractionDigits: 2 }).format(value);

function SingleProductSkeleton() {
  return (
    <div aria-busy="true" className="single-product-grid" role="status">
      <span className="sr-only">جاري تحميل تفاصيل المنتج...</span>
      <div aria-hidden="true" className="single-product-gallery-card">
        <div className="single-product-skeleton-main" />
        <div className="single-product-skeleton-thumbs">
          {Array.from({ length: 4 }, (_, index) => (
            <div className="single-product-skeleton-thumb" key={index} />
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="single-product-info-card">
        <div className="flex gap-2">
          <span className="single-product-skeleton-line w-24" />
          <span className="single-product-skeleton-line w-20" />
        </div>
        <span className="single-product-skeleton-line h-7 w-4/5" />
        <span className="single-product-skeleton-line w-1/3" />
        <div className="single-product-skeleton-box" />
        <div className="single-product-section space-y-2.5">
          <span className="single-product-skeleton-line w-24" />
          <span className="single-product-skeleton-line w-full" />
          <span className="single-product-skeleton-line w-5/6" />
        </div>
        <div className="single-product-section space-y-2.5">
          <span className="single-product-skeleton-line w-20" />
          <span className="single-product-skeleton-line w-full" />
          <span className="single-product-skeleton-line w-3/4" />
        </div>
        <div className="single-product-actions">
          <div className="single-product-skeleton-line h-12 w-36 rounded-2xl" />
          <div className="single-product-skeleton-line h-12 flex-1 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

function SingleProductDetails({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const galleryRef = useRef(null);
  const addedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const galleryImages = useMemo(() => {
    const rawImages = Array.isArray(product?.images) ? product.images : [];
    const validImages = rawImages
      .map((img) => img?.image)
      .filter(Boolean)
      .map((src) => ({
        original: src,
        thumbnail: src,
        originalAlt: product?.title || "صورة المنتج",
        thumbnailAlt: product?.title || "صورة مصغرة للمنتج",
      }));

    if (validImages.length > 0) return validImages;

    return [
      {
        original: fallbackImage,
        thumbnail: fallbackImage,
        originalAlt: product?.title || "صورة المنتج",
        thumbnailAlt: product?.title || "صورة مصغرة للمنتج",
      },
    ];
  }, [product]);

  const hasMultipleImages = galleryImages.length > 1;

  const rawRating = Number(product?.rating);
  const rating = Number.isFinite(rawRating)
    ? Math.min(Math.max(rawRating, 0), 5)
    : 0;
  const stars = Math.round(rating);
  const ratingsNumber = Number(product?.ratings_number) || 0;

  const price = Number(product?.price);
  const discount = Number(product?.discount) || 0;
  const hasNumericPrice = Number.isFinite(price);
  const hasDiscount = hasNumericPrice && discount > 0;
  const finalPrice = hasDiscount ? price * (1 - discount / 100) : price;
  const savedAmount = hasDiscount ? price - finalPrice : 0;

  const handleAddToCart = () => {
    setAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="single-product-grid">
      <section
        aria-label="معرض صور المنتج"
        className="single-product-gallery-card"
      >
        <div
          className={`single-product-gallery-wrap ${
            hasMultipleImages ? "" : "single-product-gallery-single"
          }`}
          dir="ltr"
        >
          <ImageGallery
            items={galleryImages}
            lazyLoad
            onErrorImageURL={fallbackImage}
            ref={galleryRef}
            showNav={hasMultipleImages}
            showPlayButton={false}
            showThumbnails={hasMultipleImages}
          />
        </div>
      </section>

      <section aria-label="تفاصيل المنتج" className="single-product-info-card">
        <div className="single-product-badges">
          <span className="single-product-badge-primary">
            <FontAwesomeIcon aria-hidden="true" icon={faStar} />
            منتج أصلي
          </span>
          {hasDiscount && (
            <span className="single-product-badge-discount">
              خصم {discount}%
            </span>
          )}
        </div>

        <h1 className="single-product-title">{product.title}</h1>

        <div className="top-rated-rating">
          <span
            aria-label={`التقييم ${rating} من 5`}
            className="top-rated-stars"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <FontAwesomeIcon
                aria-hidden="true"
                className={
                  index < stars
                    ? "top-rated-star-filled"
                    : "top-rated-star-empty"
                }
                icon={index < stars ? faStar : regularStar}
                key={index}
              />
            ))}
          </span>
          <span className="top-rated-rating-value">{rating}</span>
          <span className="top-rated-review-count">
            ({ratingsNumber} تقييم)
          </span>
        </div>

        <div className="single-product-price-box">
          <span className="single-product-price">
            {hasNumericPrice ? formatPrice(finalPrice) : product.price}
          </span>
          {hasDiscount && (
            <>
              <span className="single-product-old-price">
                {formatPrice(price)}
              </span>
              <span className="single-product-save-pill">
                وفّر {formatPrice(savedAmount)}
              </span>
            </>
          )}
        </div>

        {product.About && (
          <div className="single-product-section">
            <h2 className="single-product-section-label">نبذة عن المنتج</h2>
            <p className="single-product-about">{product.About}</p>
          </div>
        )}

        {product.description && (
          <div className="single-product-section">
            <h2 className="single-product-section-label">الوصف</h2>
            <p className="single-product-description">{product.description}</p>
          </div>
        )}

        <div className="single-product-actions">
          <div aria-label="اختيار الكمية" className="single-product-qty-box">
            <button
              aria-label="إنقاص الكمية"
              className="single-product-qty-btn"
              disabled={quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              type="button"
            >
              <FontAwesomeIcon aria-hidden="true" icon={faMinus} />
            </button>
            <span className="single-product-qty-value">{quantity}</span>
            <button
              aria-label="زيادة الكمية"
              className="single-product-qty-btn"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              type="button"
            >
              <FontAwesomeIcon aria-hidden="true" icon={faPlus} />
            </button>
          </div>

          <button
            className={`single-product-btn-primary ${
              added ? "single-product-btn-added" : ""
            }`}
            onClick={handleAddToCart}
            type="button"
          >
            <FontAwesomeIcon
              aria-hidden="true"
              icon={added ? faCheck : faCartShopping}
            />
            {added ? "تمت الإضافة إلى السلة" : "أضف إلى السلة"}
          </button>
        </div>

        <div className="single-product-perks">
          <div className="single-product-perk">
            <FontAwesomeIcon aria-hidden="true" icon={faTruckFast} />
            <span>شحن سريع وآمن</span>
          </div>
          <div className="single-product-perk">
            <FontAwesomeIcon aria-hidden="true" icon={faShieldHalved} />
            <span>جودة مضمونة</span>
          </div>
          <div className="single-product-perk">
            <FontAwesomeIcon aria-hidden="true" icon={faRotateLeft} />
            <span>استرجاع مرن</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function SingleProduct() {
  const { id } = useParams();
  const [retryCount, setRetryCount] = useState(0);
  const requestKey = `${id}-${retryCount}`;
  const [fetchState, setFetchState] = useState({
    key: null,
    product: null,
    error: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    Axios.get(`/${PRODUCT}/${id}`, { signal: controller.signal })
      .then(({ data }) => {
        const payload = data?.data ?? data;
        const resolvedProduct = Array.isArray(payload) ? payload[0] : payload;

        if (!resolvedProduct || typeof resolvedProduct !== "object") {
          throw new Error("Unexpected single product response");
        }

        if (active) {
          setFetchState({
            key: requestKey,
            product: resolvedProduct,
            error: false,
          });
        }
      })
      .catch((requestError) => {
        if (controller.signal.aborted) return;
        console.error("Failed to load product:", requestError);
        if (active) {
          setFetchState({
            key: requestKey,
            product: null,
            error: true,
          });
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [id, requestKey]);

  const loading = fetchState.key !== requestKey;
  const error = !loading && fetchState.error;
  const product = !loading && !error ? fetchState.product : null;

  return (
    <main className="single-product-shell" dir="rtl">
      <div className="single-product-container">
        <nav aria-label="التنقل" className="single-product-breadcrumb">
          <Link className="single-product-breadcrumb-link" to="/">
            <FontAwesomeIcon aria-hidden="true" icon={faArrowRight} />
            العودة إلى المتجر
          </Link>
          {product?.title && (
            <>
              <span aria-hidden="true">/</span>
              <span className="truncate text-slate-700">{product.title}</span>
            </>
          )}
        </nav>

        {loading && <SingleProductSkeleton />}

        {error && (
          <div
            className="single-product-state-card single-product-state-error"
            role="alert"
          >
            <p className="text-base font-bold">
              تعذر تحميل بيانات المنتج حالياً. يرجى المحاولة مرة أخرى.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                className="single-product-btn-primary"
                onClick={() => setRetryCount((prev) => prev + 1)}
                type="button"
              >
                إعادة المحاولة
              </button>
              <Link className="single-product-breadcrumb-link" to="/">
                العودة للرئيسية
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && !product && (
          <div className="single-product-state-card" role="status">
            <p className="text-base font-bold text-slate-700">
              لم يتم العثور على هذا المنتج.
            </p>
            <Link className="single-product-breadcrumb-link" to="/">
              العودة إلى المتجر
            </Link>
          </div>
        )}

        {product && (
          <SingleProductDetails
            key={product.id ?? requestKey}
            product={product}
          />
        )}
      </div>
    </main>
  );
}


