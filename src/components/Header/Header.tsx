import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "../../store/marketplace";

const chineseSlides = [
  {
    title: "全球好货",
    secondTitle: "直达家门",
    description: "来自中国的优质商品 · 免费送达",
    discount: "最高省 50%",
    category: "甄选新品",
  },
  {
    title: "限时特惠",
    secondTitle: "品质好物",
    description: "数千款商品 · 今日特价",
    discount: "低至 5 折",
    category: "热销榜单",
  },
];

const russianSlides = [
  {
    title: "Товары из Китая",
    secondTitle: "с выгодой",
    description: "Интересные товары с удобной доставкой",
    discount: "Экономия до 50%",
    category: "Новинки и хиты",
  },
  {
    title: "Больше выбора",
    secondTitle: "каждый день",
    description: "Тысячи товаров по приятным ценам",
    discount: "Скидки до 50%",
    category: "Популярное",
  },
];

type HeaderProps = {
  language: Language;
};

const Header = ({ language }: HeaderProps) => {
  const slides = language === "ru" ? russianSlides : chineseSlides;
  const [activeSlide, setActiveSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(-1);
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const outgoingTimer = useRef<number | undefined>(undefined);
  const autoplayTimer = useRef<number | undefined>(undefined);
  const resumeTimer = useRef<number | undefined>(undefined);
  const resumeDelay = 3000;

  const stopAutoplay = useCallback(() => {
    window.clearInterval(autoplayTimer.current);
    window.clearTimeout(resumeTimer.current);
  }, []);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    autoplayTimer.current = window.setInterval(() => {
      setActiveSlide((currentSlide) => {
        const nextSlide = (currentSlide + 1) % slides.length;
        setPreviousSlide(currentSlide);
        setDirection("next");
        window.clearTimeout(outgoingTimer.current);
        outgoingTimer.current = window.setTimeout(
          () => setPreviousSlide(-1),
          900,
        );
        return nextSlide;
      });
    }, 5000);
  }, [slides, stopAutoplay]);

  const resumeAutoplayLater = () => {
    stopAutoplay();
    resumeTimer.current = window.setTimeout(startAutoplay, resumeDelay);
  };

  const changeSlide = (nextSlide: number, nextDirection: "next" | "previous") => {
    if (activeSlide === nextSlide) {
      return;
    }

    resumeAutoplayLater();
    setPreviousSlide(activeSlide);
    setDirection(nextDirection);
    setActiveSlide(nextSlide);

    window.clearTimeout(outgoingTimer.current);
    outgoingTimer.current = window.setTimeout(() => {
      setPreviousSlide(-1);
    }, 900);
  };

  const showPreviousSlide = () => {
    resumeAutoplayLater();
    setActiveSlide((currentSlide) => {
      const nextSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
      setPreviousSlide(currentSlide);
      setDirection("previous");
      window.clearTimeout(outgoingTimer.current);
      outgoingTimer.current = window.setTimeout(() => setPreviousSlide(-1), 900);
      return nextSlide;
    });
  };

  const showNextSlide = () => {
    resumeAutoplayLater();
    setActiveSlide((currentSlide) => {
      const nextSlide = (currentSlide + 1) % slides.length;
      setPreviousSlide(currentSlide);
      setDirection("next");
      window.clearTimeout(outgoingTimer.current);
      outgoingTimer.current = window.setTimeout(() => setPreviousSlide(-1), 900);
      return nextSlide;
    });
  };

  useEffect(() => {
    startAutoplay();

    return () => {
      stopAutoplay();
      window.clearTimeout(outgoingTimer.current);
    };
  }, [startAutoplay, stopAutoplay]);

  return (
    <header className={`header ${language === "ru" ? "header--ru" : ""}`}>
      <div className="container">
        <div className="header__slider">
          {slides.map((slide, index) => (
            <article
              className={[
                "header__slide",
                index === activeSlide
                  ? `header__slide--active header__slide--enter-${direction}`
                  : "",
                index === previousSlide
                  ? `header__slide--leave-${direction}`
                  : "",
              ].join(" ")}
              key={slide.title}
              aria-hidden={index !== activeSlide}
            >
              <div className="header__content">
                <span className="header__label">{slide.category}</span>
                <h1 className="header__title">
                  {slide.title}
                  <span>{slide.secondTitle}</span>
                </h1>
                <p className="header__description">{slide.description}</p>
                <a
                  className="header__button"
                  href="#catalog"
                  onMouseEnter={stopAutoplay}
                  onMouseLeave={resumeAutoplayLater}
                  onFocus={stopAutoplay}
                  onBlur={resumeAutoplayLater}
                  onTouchStart={stopAutoplay}
                  onTouchEnd={resumeAutoplayLater}
                >
                  {language === "ru" ? "Выбрать товары" : "立即选购"}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </a>
              </div>

              <div className="header__showcase" aria-label={slide.discount}>
                <div className="header__showcase-glow" />
                <div className="header__discount">
                  <span>{language === "ru" ? "Спецпредложение" : "限时优惠"}</span>
                  <strong>{slide.discount}</strong>
                </div>
                <div className="header__gift header__gift--one">
                  <span className="header__gift-box">礼</span>
                  <span className="header__gift-ribbon" />
                </div>
                <div className="header__gift header__gift--two">
                  <span className="header__gift-box">品</span>
                  <span className="header__gift-ribbon" />
                </div>
                <span className="header__spark header__spark--one">✦</span>
                <span className="header__spark header__spark--two">✦</span>
                <span className="header__spark header__spark--three">·</span>
              </div>
            </article>
          ))}

          <button
            className="header__arrow header__arrow--previous"
            type="button"
            onClick={showPreviousSlide}
            aria-label={language === "ru" ? "Предыдущий слайд" : "上一页"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            className="header__arrow header__arrow--next"
            type="button"
            onClick={showNextSlide}
            aria-label={language === "ru" ? "Следующий слайд" : "下一页"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="header__dots" aria-label={language === "ru" ? "Выбор слайда" : "选择页面"}>
            {slides.map((slide, index) => (
              <button
                className={`header__dot ${
                  index === activeSlide ? "header__dot--active" : ""
                }`}
                type="button"
                key={slide.title}
                onClick={() =>
                  changeSlide(index, index > activeSlide ? "next" : "previous")
                }
                aria-label={
                  language === "ru"
                    ? `Показать слайд ${index + 1}`
                    : `显示第 ${index + 1} 页`
                }
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
