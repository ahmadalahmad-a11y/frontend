import { faArrowLeft, faStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router-dom";
import fallbackImage from "../../../assets/images/shampoo.png";

const formatPrice = (value) =>
  new Intl.NumberFormat("ar", { maximumFractionDigits: 2 }).format(value);

export default function ProductCart({ product }) {
  const rawRating = Number(product.rating);
  const rating = Number.isFinite(rawRating)
    ? Math.min(Math.max(rawRating, 0), 5)
    : 0;
  const stars = Math.round(rating);
  const price = Number(product.price);
  const discount = Number(product.discount) || 0;
  const hasDiscount = Number.isFinite(price) && discount > 0;
  const discountedPrice = price * (1 - discount / 100);
  const ratingsNumber = Number(product.ratings_number) || 0;

  return (
    <NavLink
      aria-label={`عرض ${product.title}`}
      className="top-rated-card group"
      to={`/product/${product.id}`}
    >
      <div className="top-rated-image-wrap">
        <span aria-hidden="true" className="top-rated-image-glow" />
        <span className="top-rated-badge">
          <FontAwesomeIcon aria-hidden="true" icon={faStar} />
          عرض خاص
        </span>
        {discount > 0 && (
          <span className="top-rated-discount-badge">خصم {discount}%</span>
        )}
        <img
          alt={product.title || "صورة المنتج"}
          className="top-rated-image"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackImage;
          }}
          src={product.images?.[0]?.image || fallbackImage}
        />
      </div>

      <div className="top-rated-content">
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

        <h3 className="top-rated-title">{product.title}</h3>
        <p className="top-rated-description">{product.description}</p>

        <div className="top-rated-footer">
          <div className="top-rated-prices">
            <span className="top-rated-price">
              {hasDiscount ? formatPrice(discountedPrice) : product.price}
            </span>
            {hasDiscount && (
              <span className="top-rated-old-price">{formatPrice(price)}</span>
            )}
          </div>
          <span aria-hidden="true" className="top-rated-link-icon">
            <FontAwesomeIcon icon={faArrowLeft} />
          </span>
        </div>
      </div>
    </NavLink>
  );
}
