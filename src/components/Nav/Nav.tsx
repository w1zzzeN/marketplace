import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { logo } from "../../assets/image";
import { products } from "../Main/products";
import {
  formatPrice,
  getProductCategoryLabel,
  translate,
  type Language,
  type PanelName,
  type Profile,
} from "../../store/marketplace";
import type { Product } from "../Main/types";

type NavProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  language: Language;
  onLanguageChange: () => void;
  activePanel: PanelName | null;
  onOpenPanel: (panel: PanelName) => void;
  profile: Profile | null;
  favoriteCount: number;
  cartCount: number;
};

const Nav = ({
  searchTerm,
  onSearchChange,
  language,
  onLanguageChange,
  activePanel,
  onOpenPanel,
  profile,
  favoriteCount,
  cartCount,
}: NavProps) => {
  const searchInput = useRef<HTMLInputElement>(null);
  const languageMenu = useRef<HTMLDivElement>(null);
  const searchField = useRef<HTMLDivElement>(null);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(0);
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad|iPod/i.test(navigator.platform);

  const suggestions = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    if (!query) return [];

    return products
      .filter((product) => {
        const category = getProductCategoryLabel(product.category, language);
        return (
          product.name.toLocaleLowerCase().includes(query) ||
          product.nameZh?.toLocaleLowerCase().includes(query) ||
          category.toLocaleLowerCase().includes(query)
        );
      })
      .slice(0, 6);
  }, [language, searchTerm]);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (
        event.code !== "KeyK" ||
        !(isMac ? event.metaKey : event.ctrlKey) ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      searchInput.current?.focus();
      searchInput.current?.select();
    };

    document.addEventListener("keydown", focusSearch, true);
    return () => document.removeEventListener("keydown", focusSearch, true);
  }, [isMac]);

  useEffect(() => {
    if (!isLanguageMenuOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !languageMenu.current?.contains(event.target)
      ) {
        setIsLanguageMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsLanguageMenuOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isLanguageMenuOpen]);

  useEffect(() => {
    if (!isSearchFocused) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !searchField.current?.contains(event.target)
      ) {
        setIsSearchFocused(false);
        setActiveSuggestion(0);
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isSearchFocused]);

  const selectedSuggestionIndex = suggestions.length
    ? Math.min(activeSuggestion, suggestions.length - 1)
    : 0;

  const selectSuggestion = (product: Product) => {
    const productName =
      language === "zh" ? product.nameZh ?? product.name : product.name;
    onSearchChange(productName);
    setIsSearchFocused(false);
    searchInput.current?.blur();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchKeyDown = (
    event: ReactKeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Escape") {
      setIsSearchFocused(false);
      return;
    }

    if (!isSearchFocused || suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveSuggestion((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveSuggestion(
        (index) => (index - 1 + suggestions.length) % suggestions.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      selectSuggestion(suggestions[selectedSuggestionIndex]);
    }
  };

  const actionClass = (panel: PanelName) =>
    `nav__action ${activePanel === panel ? "nav__action--active" : ""}`;

  return (
    <nav className="nav">
      <div className="container">
        <a className="nav__home" href="#catalog" aria-label="Marketplace">
          <img src={logo} alt="Marketplace" className="nav__logo" />
        </a>

        <div className="nav__search-group">
          <div className="nav__search-field" ref={searchField}>
            <label className="nav__search-container">
              <svg
                className="nav__search-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                ref={searchInput}
                type="search"
                placeholder={translate(language, "searchPlaceholder")}
                value={searchTerm}
                onFocus={() => setIsSearchFocused(true)}
                onKeyDown={handleSearchKeyDown}
                onChange={(event) => {
                  setActiveSuggestion(0);
                  onSearchChange(event.target.value);
                }}
                aria-label={translate(language, "searchLabel")}
                aria-autocomplete="list"
                aria-expanded={isSearchFocused && Boolean(searchTerm.trim())}
                aria-controls="nav-search-suggestions"
                aria-activedescendant={
                  isSearchFocused && suggestions[selectedSuggestionIndex]
                    ? `nav-search-option-${suggestions[selectedSuggestionIndex].id}`
                    : undefined
                }
              />
              {searchTerm && (
                <button
                  className="nav__clear-search"
                  type="button"
                  onClick={() => {
                    setActiveSuggestion(0);
                    onSearchChange("");
                    searchInput.current?.focus();
                  }}
                  aria-label={translate(language, "close")}
                >
                  ×
                </button>
              )}
              <span className="nav__search-hint">
                {isMac ? "⌘ K" : "Ctrl K"}
              </span>
            </label>

            {isSearchFocused && searchTerm.trim() && (
              <div
                className="nav__suggestions"
                id="nav-search-suggestions"
                role="listbox"
                aria-label={translate(language, "searchSuggestions")}
              >
                {suggestions.length > 0 ? (
                  suggestions.map((product, index) => {
                    const productName =
                      language === "zh"
                        ? product.nameZh ?? product.name
                        : product.name;

                    return (
                      <button
                        className={`nav__suggestion ${index === selectedSuggestionIndex ? "nav__suggestion--active" : ""}`}
                        id={`nav-search-option-${product.id}`}
                        key={product.id}
                        type="button"
                        role="option"
                        aria-selected={index === selectedSuggestionIndex}
                        onMouseEnter={() => setActiveSuggestion(index)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => selectSuggestion(product)}
                      >
                        <img
                          src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=96&h=96&q=70`}
                          alt=""
                        />
                        <span className="nav__suggestion-info">
                          <strong>{productName}</strong>
                          <small>
                            {getProductCategoryLabel(product.category, language)}
                          </small>
                        </span>
                        <span className="nav__suggestion-price">
                          {formatPrice(product.price, language)}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <p className="nav__suggestions-empty">
                    {translate(language, "searchNoSuggestions")}
                  </p>
                )}
              </div>
            )}
          </div>

          <a className="nav__catalog" href="#catalog">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v16" />
              <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
            </svg>
            <span>{translate(language, "catalog")}</span>
          </a>
        </div>

        <div className="nav__menu">
          <div className="nav__language" ref={languageMenu}>
            <button
              className={`nav__lang-toggle ${isLanguageMenuOpen ? "nav__lang-toggle--open" : ""}`}
              type="button"
              onClick={() => setIsLanguageMenuOpen((isOpen) => !isOpen)}
              aria-label={translate(language, "language")}
              aria-expanded={isLanguageMenuOpen}
              aria-haspopup="menu"
              title={translate(language, "language")}
            >
              <span>{language === "ru" ? "RU" : "中文"}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {isLanguageMenuOpen && (
              <div className="nav__language-menu" role="menu">
                <span className="nav__language-heading">
                  {translate(language, "language")}
                </span>
                <button
                  className={`nav__language-option ${language === "ru" ? "nav__language-option--active" : ""}`}
                  type="button"
                  role="menuitemradio"
                  aria-checked={language === "ru"}
                  onClick={() => {
                    if (language !== "ru") onLanguageChange();
                    setIsLanguageMenuOpen(false);
                  }}
                >
                  <span className="nav__language-code">RU</span>
                  <span>Русский</span>
                  {language === "ru" && <span className="nav__language-check">✓</span>}
                </button>
                <button
                  className={`nav__language-option ${language === "zh" ? "nav__language-option--active" : ""}`}
                  type="button"
                  role="menuitemradio"
                  aria-checked={language === "zh"}
                  onClick={() => {
                    if (language !== "zh") onLanguageChange();
                    setIsLanguageMenuOpen(false);
                  }}
                >
                  <span className="nav__language-code">CN</span>
                  <span>简体中文</span>
                  {language === "zh" && <span className="nav__language-check">✓</span>}
                </button>
              </div>
            )}
          </div>

          <button
            className={actionClass("wishlist")}
            type="button"
            onClick={() => onOpenPanel("wishlist")}
          >
            <span className="nav__action-icon">
              <HeartIcon />
              {favoriteCount > 0 && (
                <span className="nav__count">{favoriteCount}</span>
              )}
            </span>
            <span>{translate(language, "wishlist")}</span>
          </button>

          <button
            className={actionClass("cart")}
            type="button"
            onClick={() => onOpenPanel("cart")}
          >
            <span className="nav__action-icon">
              <CartIcon />
              {cartCount > 0 && <span className="nav__count">{cartCount}</span>}
            </span>
            <span>{translate(language, "cart")}</span>
          </button>

          <button
            className={actionClass("orders")}
            type="button"
            onClick={() => onOpenPanel("orders")}
          >
            <span className="nav__action-icon"><PackageIcon /></span>
            <span>{translate(language, "orders")}</span>
          </button>

          <button
            className={`nav__profile ${activePanel === "profile" ? "nav__profile--active" : ""}`}
            type="button"
            onClick={() => onOpenPanel("profile")}
          >
            <span className="avatar">{profile?.name.trim().charAt(0) || "?"}</span>
            <span>{profile?.name || translate(language, "signIn")}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
  </svg>
);

const CartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m2 3 2 1 2.5 12h12l2-8H5" />
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
  </svg>
);

const PackageIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="M3 8v9l9 5 9-5V8M12 13v9" />
  </svg>
);

export default Nav;
