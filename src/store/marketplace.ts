import type { Product } from "../components/Main/types";

export type Language = "ru" | "zh";
export type PanelName = "wishlist" | "cart" | "orders" | "profile";

export type Profile = {
  name: string;
  email: string;
};

export type Order = {
  id: string;
  productIds: number[];
  total: number;
  createdAt: string;
  status: "processing" | "shipped" | "delivered";
};

export const STORAGE_KEYS = {
  language: "marketplace-language",
  favorites: "marketplace-favorites",
  cart: "marketplace-cart",
  orders: "marketplace-orders",
  profile: "marketplace-profile",
} as const;

export const text = {
  ru: {
    searchPlaceholder: "Найти товары из Китая",
    searchLabel: "Поиск товаров",
    searchSuggestions: "Подходящие товары",
    searchNoSuggestions: "Товары не найдены",
    catalog: "Каталог",
    wishlist: "Избранное",
    cart: "Корзина",
    orders: "Заказы",
    signIn: "Войти",
    profile: "Профиль",
    language: "Язык",
    favoritesTitle: "Избранное",
    cartTitle: "Корзина",
    ordersTitle: "Мои заказы",
    profileTitle: "Профиль покупателя",
    emptyWishlist: "В избранном пока пусто",
    emptyCart: "Корзина пока пуста",
    emptyOrders: "Заказов пока нет",
    emptyHint: "Добавьте товары из каталога, и они появятся здесь.",
    remove: "Убрать",
    checkout: "Оформить заказ",
    total: "Итого",
    close: "Закрыть",
    orderSuccess: "Заказ оформлен!",
    orderId: "Заказ",
    orderStatus: "Обрабатывается",
    name: "Имя",
    email: "Электронная почта",
    saveProfile: "Сохранить профиль",
    profileSaved: "Профиль сохранён на этом устройстве.",
    logout: "Выйти из профиля",
    profileRequired: "Введите имя и электронную почту.",
    localProfileNote: "Демо-профиль сохраняется только на этом устройстве.",
    allProducts: "Все товары",
    electronics: "Электроника",
    home: "Для дома",
    clothing: "Одежда",
    accessories: "Аксессуары",
    popularProducts: "Популярные товары",
    collection: "Обновляемая подборка",
    found: "Найдено",
    sort: "Сортировка:",
    sortPopular: "Сначала популярные",
    sortCheapest: "Сначала дешевле",
    sortExpensive: "Сначала дороже",
    sortRating: "По рейтингу",
    loadMore: "Показать ещё",
    notFound: "Ничего не нашлось",
    notFoundHint: "Попробуйте изменить запрос или выбрать другую категорию.",
    delivery: "Доставка из Китая от 5 дней",
    addToCart: "В корзину",
    added: "Добавлено",
    removeFavorite: "Убрать из избранного",
    addFavorite: "Добавить в избранное",
    categoryHome: "Для дома",
  },
  zh: {
    searchPlaceholder: "搜索中国商品",
    searchLabel: "搜索商品",
    searchSuggestions: "相关商品",
    searchNoSuggestions: "没有找到相关商品",
    catalog: "商品目录",
    wishlist: "收藏",
    cart: "购物车",
    orders: "订单",
    signIn: "登录",
    profile: "个人资料",
    language: "语言",
    favoritesTitle: "我的收藏",
    cartTitle: "购物车",
    ordersTitle: "我的订单",
    profileTitle: "买家资料",
    emptyWishlist: "收藏夹还是空的",
    emptyCart: "购物车还是空的",
    emptyOrders: "暂无订单",
    emptyHint: "在商品目录中添加商品，它们会显示在这里。",
    remove: "移除",
    checkout: "提交订单",
    total: "合计",
    close: "关闭",
    orderSuccess: "订单已提交！",
    orderId: "订单",
    orderStatus: "处理中",
    name: "姓名",
    email: "电子邮箱",
    saveProfile: "保存资料",
    profileSaved: "资料已保存在此设备上。",
    logout: "退出登录",
    profileRequired: "请输入姓名和电子邮箱。",
    localProfileNote: "演示资料仅保存在此设备上。",
    allProducts: "全部商品",
    electronics: "电子产品",
    home: "家居用品",
    clothing: "服装",
    accessories: "配饰",
    popularProducts: "热门商品",
    collection: "精选商品",
    found: "找到",
    sort: "排序：",
    sortPopular: "热门优先",
    sortCheapest: "价格从低到高",
    sortExpensive: "价格从高到低",
    sortRating: "按评分",
    loadMore: "查看更多",
    notFound: "没有找到商品",
    notFoundHint: "请尝试更改搜索词或选择其他类别。",
    delivery: "中国发货，约5天送达",
    addToCart: "加入购物车",
    added: "已添加",
    removeFavorite: "取消收藏",
    addFavorite: "加入收藏",
    categoryHome: "家居用品",
  },
} as const;

export type TranslationKey = keyof typeof text.ru;

export const translate = (language: Language, key: TranslationKey) =>
  text[language][key];

export const formatPrice = (price: number, language: Language) =>
  `¥${new Intl.NumberFormat(language === "zh" ? "zh-CN" : "ru-RU").format(
    Math.round(price / 12),
  )}`;

export const getProductCategoryLabel = (
  category: Product["category"],
  language: Language,
) => {
  if (language === "ru") return category;

  switch (category) {
    case "Электроника":
      return text.zh.electronics;
    case "Для дома":
      return text.zh.home;
    case "Одежда":
      return text.zh.clothing;
    case "Аксессуары":
      return text.zh.accessories;
    default:
      return category;
  }
};

export const loadStoredValue = <T,>(key: string, fallback: T): T => {
  try {
    const storedValue = localStorage.getItem(key);
    return storedValue === null ? fallback : (JSON.parse(storedValue) as T);
  } catch (error) {
    console.error(`Could not read marketplace data "${key}".`, error);
    return fallback;
  }
};
