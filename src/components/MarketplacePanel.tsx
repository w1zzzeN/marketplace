import { useEffect, useState, type FormEvent } from "react";
import { products } from "./Main/products";
import {
  formatPrice,
  translate,
  type Language,
  type Order,
  type PanelName,
  type Profile,
} from "../store/marketplace";

type MarketplacePanelProps = {
  panel: PanelName;
  language: Language;
  favoriteIds: number[];
  cartIds: number[];
  orders: Order[];
  profile: Profile | null;
  onClose: () => void;
  onRemoveFavorite: (id: number) => void;
  onRemoveCartItem: (id: number) => void;
  onCheckout: () => void;
  onSaveProfile: (profile: Profile) => void;
  onLogout: () => void;
};

const MarketplacePanel = ({
  panel,
  language,
  favoriteIds,
  cartIds,
  orders,
  profile,
  onClose,
  onRemoveFavorite,
  onRemoveCartItem,
  onCheckout,
  onSaveProfile,
  onLogout,
}: MarketplacePanelProps) => {
  const [name, setName] = useState(profile?.name ?? "");
  const [email, setEmail] = useState(profile?.email ?? "");
  const [error, setError] = useState("");
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const titleByPanel: Record<PanelName, string> = {
    wishlist: t("favoritesTitle"),
    cart: t("cartTitle"),
    orders: t("ordersTitle"),
    profile: t("profileTitle"),
  };

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t("profileRequired"));
      return;
    }

    setError("");
    onSaveProfile({ name: trimmedName, email: trimmedEmail });
  };

  const itemIds = panel === "wishlist" ? favoriteIds : cartIds;
  const panelProducts = itemIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product !== undefined);
  const cartTotal = panelProducts.reduce((total, product) => total + product.price, 0);

  return (
    <div className="market-panel__backdrop" onMouseDown={onClose}>
      <section
        className="market-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="market-panel-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="market-panel__header">
          <h2 id="market-panel-title">{titleByPanel[panel]}</h2>
          <button
            className="market-panel__close"
            type="button"
            onClick={onClose}
            aria-label={t("close")}
          >
            ×
          </button>
        </header>

        {(panel === "wishlist" || panel === "cart") && (
          <>
            {panelProducts.length > 0 ? (
              <div className="market-panel__items">
                {panelProducts.map((product) => (
                  <article className="market-panel__item" key={product.id}>
                    <img
                      src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=160&h=160&q=75`}
                      alt={language === "zh" ? product.nameZh ?? product.name : product.name}
                    />
                    <div className="market-panel__item-info">
                      <h3>
                        {language === "zh"
                          ? product.nameZh ?? product.name
                          : product.name}
                      </h3>
                      <strong>{formatPrice(product.price, language)}</strong>
                    </div>
                    <button
                      className="market-panel__remove"
                      type="button"
                      onClick={() =>
                        panel === "wishlist"
                          ? onRemoveFavorite(product.id)
                          : onRemoveCartItem(product.id)
                      }
                    >
                      {t("remove")}
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="market-panel__empty">
                <span>{panel === "wishlist" ? "♡" : "🛒"}</span>
                <h3>
                  {panel === "wishlist" ? t("emptyWishlist") : t("emptyCart")}
                </h3>
                <p>{t("emptyHint")}</p>
              </div>
            )}

            {panel === "cart" && panelProducts.length > 0 && (
              <footer className="market-panel__footer">
                <p>
                  <span>{t("total")}</span>
                  <strong>{formatPrice(cartTotal, language)}</strong>
                </p>
                <button
                  className="market-panel__primary"
                  type="button"
                  onClick={onCheckout}
                >
                  {t("checkout")}
                </button>
              </footer>
            )}
          </>
        )}

        {panel === "orders" && (
          <div className="market-panel__orders">
            {orders.length > 0 ? (
              [...orders].reverse().map((order) => (
                <article className="market-panel__order" key={order.id}>
                  <div>
                    <strong>{t("orderId")} #{order.id}</strong>
                    <span>
                      {new Intl.DateTimeFormat(
                        language === "zh" ? "zh-CN" : "ru-RU",
                      ).format(new Date(order.createdAt))}
                    </span>
                  </div>
                  <p>
                    {order.productIds.length} · {formatPrice(order.total, language)}
                  </p>
                  <span className="market-panel__status">{t("orderStatus")}</span>
                </article>
              ))
            ) : (
              <div className="market-panel__empty">
                <span>▤</span>
                <h3>{t("emptyOrders")}</h3>
                <p>{t("emptyHint")}</p>
              </div>
            )}
          </div>
        )}

        {panel === "profile" && (
          <form
            className="market-panel__profile"
            onSubmit={handleProfileSubmit}
          >
            <label>
              <span>{t("name")}</span>
              <input
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
            <label>
              <span>{t("email")}</span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            {error && <p className="market-panel__error">{error}</p>}
            <p className="market-panel__note">{t("localProfileNote")}</p>
            <button className="market-panel__primary" type="submit">
              {t("saveProfile")}
            </button>
            {profile && (
              <button
                className="market-panel__logout"
                type="button"
                onClick={onLogout}
              >
                {t("logout")}
              </button>
            )}
          </form>
        )}
      </section>
    </div>
  );
};

export default MarketplacePanel;
