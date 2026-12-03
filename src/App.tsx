import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header/Header.tsx";
import Main from "./components/Main/Main.tsx";
import MarketplacePanel from "./components/MarketplacePanel.tsx";
import Nav from "./components/Nav/Nav.tsx";
import { products } from "./components/Main/products";
import {
  loadStoredValue,
  STORAGE_KEYS,
  type Language,
  type Order,
  type PanelName,
  type Profile,
} from "./store/marketplace";

const useStoredState = <T,>(key: string, initialValue: T) => {
  const [value, setValue] = useState(() => loadStoredValue(key, initialValue));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Could not save marketplace data "${key}".`, error);
    }
  }, [key, value]);

  return [value, setValue] as const;
};

const toggleId = (ids: number[], id: number) =>
  ids.includes(id) ? ids.filter((currentId) => currentId !== id) : [...ids, id];

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [language, setLanguage] = useStoredState<Language>(
    STORAGE_KEYS.language,
    "ru",
  );
  const [favoriteIds, setFavoriteIds] = useStoredState<number[]>(
    STORAGE_KEYS.favorites,
    [],
  );
  const [cartIds, setCartIds] = useStoredState<number[]>(STORAGE_KEYS.cart, []);
  const [orders, setOrders] = useStoredState<Order[]>(STORAGE_KEYS.orders, []);
  const [profile, setProfile] = useStoredState<Profile | null>(
    STORAGE_KEYS.profile,
    null,
  );
  const [activePanel, setActivePanel] = useState<PanelName | null>(null);

  useEffect(() => {
    document.documentElement.lang = language === "ru" ? "ru" : "zh-CN";
  }, [language]);

  const closePanel = useCallback(() => setActivePanel(null), []);
  const toggleFavorite = (id: number) =>
    setFavoriteIds((current) => toggleId(current, id));

  const toggleCart = (id: number) =>
    setCartIds((current) => toggleId(current, id));

  const checkout = () => {
    const orderedProducts = cartIds
      .map((id) => products.find((product) => product.id === id))
      .filter((product) => product !== undefined);

    if (orderedProducts.length === 0) return;

    const newOrder: Order = {
      id: Date.now().toString().slice(-8),
      productIds: orderedProducts.map((product) => product.id),
      total: orderedProducts.reduce((total, product) => total + product.price, 0),
      createdAt: new Date().toISOString(),
      status: "processing",
    };

    setOrders((current) => [...current, newOrder]);
    setCartIds([]);
    setActivePanel("orders");
  };

  return (
    <>
      <Nav
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        language={language}
        onLanguageChange={() =>
          setLanguage((current) => (current === "ru" ? "zh" : "ru"))
        }
        activePanel={activePanel}
        onOpenPanel={setActivePanel}
        profile={profile}
        favoriteCount={favoriteIds.length}
        cartCount={cartIds.length}
      />
      <Header language={language} />
      <Main
        searchTerm={searchTerm}
        language={language}
        favoriteIds={favoriteIds}
        cartIds={cartIds}
        onToggleFavorite={toggleFavorite}
        onToggleCart={toggleCart}
      />
      {activePanel && (
        <MarketplacePanel
          key={activePanel}
          panel={activePanel}
          language={language}
          favoriteIds={favoriteIds}
          cartIds={cartIds}
          orders={orders}
          profile={profile}
          onClose={closePanel}
          onRemoveFavorite={toggleFavorite}
          onRemoveCartItem={toggleCart}
          onCheckout={checkout}
          onSaveProfile={(nextProfile) => {
            setProfile(nextProfile);
            setActivePanel(null);
          }}
          onLogout={() => {
            setProfile(null);
            setActivePanel(null);
          }}
        />
      )}
    </>
  );
};

export default App;
