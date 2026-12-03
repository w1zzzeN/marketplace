import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { categories, LOAD_MORE_COUNT, products } from "./products";
import {
  getProductCategoryLabel,
  translate,
  type Language,
} from "../../store/marketplace";

type MainProps = {
  searchTerm: string;
  language: Language;
  favoriteIds: number[];
  cartIds: number[];
  onToggleFavorite: (id: number) => void;
  onToggleCart: (id: number) => void;
};

const Main = ({
  searchTerm,
  language,
  favoriteIds,
  cartIds,
  onToggleFavorite,
  onToggleCart,
}: MainProps) => {
  const [sortOrder, setSortOrder] = useState("popular");
  const [activeCategory, setActiveCategory] = useState("Все товары");
  const [pagination, setPagination] = useState({ filter: "", count: 30 });
  const filterKey = `${searchTerm}\u0000${activeCategory}`;
  const visibleCount =
    pagination.filter === filterKey ? pagination.count : 30;

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    const result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "Все товары" || product.category === activeCategory;
      const matchesSearch =
        !query ||
        product.name.toLocaleLowerCase().includes(query) ||
        product.nameZh?.toLocaleLowerCase().includes(query) ||
        product.category.toLocaleLowerCase().includes(query) ||
        getProductCategoryLabel(product.category, language)
          .toLocaleLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });

    switch (sortOrder) {
      case "price-asc":
        result.sort((first, second) => first.price - second.price);
        break;
      case "price-desc":
        result.sort((first, second) => second.price - first.price);
        break;
      case "rating":
        result.sort((first, second) => second.rating - first.rating);
        break;
    }

    return result;
  }, [activeCategory, language, searchTerm, sortOrder]);

  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);

  const categoryLabel = (category: string) => {
    if (category === "Все товары") return t("allProducts");
    if (category === "Электроника") return t("electronics");
    if (category === "Для дома") return t("home");
    if (category === "Одежда") return t("clothing");
    return t("accessories");
  };

  return (
    <main className="main" id="catalog">
      <div className="container">
        <section className="main__intro">
          <div>
            <span className="main__eyebrow">
              {language === "ru" ? "ВАША НАХОДКА УЖЕ ЗДЕСЬ" : "发现好物，从这里开始"}
            </span>
            <h2 className="main__title">
              {language === "ru" ? "Выбирайте с удовольствием" : "尽情挑选心仪好物"}
            </h2>
            <p className="main__subtitle">
              {language === "ru"
                ? "Тысячи интересных вещей — от проверенных продавцов"
                : "精选好物，来自值得信赖的商家"}
            </p>
          </div>
          <div className="main__trust">
            <span className="main__trust-icon">✦</span>
            <span>
              <strong>{language === "ru" ? "Бережная доставка" : "安心配送"}</strong>
              <small>
                {language === "ru" ? "Заказы приедут прямо к вам" : "好物直送到家"}
              </small>
            </span>
          </div>
        </section>

        <section className="main__catalog" aria-label={t("catalog")}>
          <div className="main__catalog-heading">
            <div>
              <h3>{t("popularProducts")}</h3>
              <span className="main__result-count">
                {searchTerm
                  ? `${t("found")}: ${filteredProducts.length}`
                  : t("collection")}
              </span>
            </div>
            <label className="main__sort">
              <span>{t("sort")}</span>
              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                aria-label={t("sort")}
              >
                <option value="popular">{t("sortPopular")}</option>
                <option value="price-asc">{t("sortCheapest")}</option>
                <option value="price-desc">{t("sortExpensive")}</option>
                <option value="rating">{t("sortRating")}</option>
              </select>
            </label>
          </div>

          <div className="main__categories" aria-label={t("catalog")}>
            {categories.map((category) => (
              <button
                className={`main__category ${
                  activeCategory === category ? "main__category--active" : ""
                }`}
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {categoryLabel(category)}
              </button>
            ))}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="main__grid">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  language={language}
                  isFavorite={favoriteIds.includes(product.id)}
                  isInCart={cartIds.includes(product.id)}
                  onToggleFavorite={onToggleFavorite}
                  onToggleCart={onToggleCart}
                />
              ))}
            </div>
          ) : (
            <div className="main__empty">
              <span>⌕</span>
              <h3>{t("notFound")}</h3>
              <p>{t("notFoundHint")}</p>
            </div>
          )}

          {visibleCount < filteredProducts.length && (
            <button
              className="main__load-more"
              type="button"
              onClick={() =>
                setPagination((current) => ({
                  filter: filterKey,
                  count:
                    (current.filter === filterKey ? current.count : 30) +
                    LOAD_MORE_COUNT,
                }))
              }
            >
              {t("loadMore")}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          )}
        </section>
      </div>
    </main>
  );
};

export default Main;
