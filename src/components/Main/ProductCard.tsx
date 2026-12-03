import type { Product } from "./types";
import {
  formatPrice,
  getProductCategoryLabel,
  translate,
  type Language,
} from "../../store/marketplace";

type ProductCardProps = {
  product: Product;
  language: Language;
  isFavorite: boolean;
  isInCart: boolean;
  onToggleFavorite: (id: number) => void;
  onToggleCart: (id: number) => void;
};

const ProductCard = ({
  product,
  language,
  isFavorite,
  isInCart,
  onToggleFavorite,
  onToggleCart,
}: ProductCardProps) => {
  const productName =
    language === "zh" ? product.nameZh ?? product.name : product.name;

  return (
    <article className="product-card">
      <div className="product-card__image-link">
        <img
          className="product-card__image"
          src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&h=800&q=85`}
          alt={productName}
          loading="lazy"
        />
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}
      </div>

      <button
        className={`product-card__favorite ${isFavorite ? "product-card__favorite--active" : ""}`}
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        aria-label={translate(
          language,
          isFavorite ? "removeFavorite" : "addFavorite",
        )}
        aria-pressed={isFavorite}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        </svg>
      </button>

      <div className="product-card__body">
        <span className="product-card__category">
          {getProductCategoryLabel(product.category, language)}
        </span>
        <h4 className="product-card__name">{productName}</h4>

        <div className="product-card__rating">
          <span aria-label={`Рейтинг ${product.rating} из 5`}>
            ★ {product.rating}
          </span>
          <span>({new Intl.NumberFormat("ru-RU").format(product.reviews)})</span>
        </div>

        <div className="product-card__price-row">
          <strong className="product-card__price">
            {formatPrice(product.price, language)}
          </strong>
          <del className="product-card__old-price">
            {formatPrice(product.oldPrice, language)}
          </del>
        </div>

        <span className="product-card__delivery">
          {translate(language, "delivery")}
        </span>
        <button
          className={`product-card__add ${isInCart ? "product-card__add--added" : ""}`}
          type="button"
          onClick={isInCart ? undefined : () => onToggleCart(product.id)}
          disabled={isInCart}
        >
          {isInCart
            ? `✓ ${translate(language, "added")}`
            : translate(language, "addToCart")}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
