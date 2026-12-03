import type { Product } from "./types";
import { productNamesZh } from "./productNames.zh";

const featuredProducts: Product[] = [
  { id: 1, name: "Беспроводные наушники с шумоподавлением", category: "Электроника", price: 2490, oldPrice: 4990, rating: 4.9, reviews: 1824, badge: "Хит продаж", image: "photo-1505740420928-5e560c06d30e" },
  { id: 2, name: "Умные часы с AMOLED-дисплеем", category: "Электроника", price: 3890, oldPrice: 7290, rating: 4.8, reviews: 956, badge: "−46%", image: "photo-1523275335684-37898b6baf30" },
  { id: 3, name: "Кожаная сумка через плечо", category: "Аксессуары", price: 3150, oldPrice: 5400, rating: 4.7, reviews: 624, image: "photo-1548036328-c9fa89d128fa" },
  { id: 4, name: "Настольная лампа в скандинавском стиле", category: "Для дома", price: 1890, oldPrice: 3200, rating: 4.9, reviews: 412, badge: "−41%", image: "photo-1507473885765-e6ed057f782c" },
  { id: 5, name: "Кроссовки на каждый день", category: "Одежда", price: 4290, oldPrice: 6990, rating: 4.8, reviews: 1430, image: "photo-1542291026-7eec264c27ff" },
  { id: 6, name: "Портативная колонка с глубоким басом", category: "Электроника", price: 2790, oldPrice: 4590, rating: 4.8, reviews: 870, badge: "Выбор покупателей", image: "photo-1608043152269-423dbba4e7e1" },
  { id: 7, name: "Керамическая ваза ручной работы", category: "Для дома", price: 1450, oldPrice: 2200, rating: 4.9, reviews: 208, image: "photo-1578500494198-246f612d3b3d" },
  { id: 8, name: "Солнцезащитные очки в тонкой оправе", category: "Аксессуары", price: 1190, oldPrice: 2490, rating: 4.6, reviews: 531, badge: "−52%", image: "photo-1511499767150-a48a237f0083" },
  { id: 9, name: "Рюкзак для города и путешествий", category: "Аксессуары", price: 2890, oldPrice: 4700, rating: 4.8, reviews: 761, image: "photo-1553062407-98eeb64c6a62" },
  { id: 10, name: "Механическая клавиатура с подсветкой", category: "Электроника", price: 3590, oldPrice: 5900, rating: 4.7, reviews: 1102, badge: "Хит продаж", image: "photo-1587829741301-dc798b83add3" },
  { id: 11, name: "Увлажнитель воздуха с мягкой подсветкой", category: "Для дома", price: 2190, oldPrice: 3800, rating: 4.8, reviews: 397, image: "photo-1608571423902-eed4a5ad8108" },
  { id: 12, name: "Мягкий плед для уютных вечеров", category: "Для дома", price: 1690, oldPrice: 2900, rating: 4.9, reviews: 674, image: "photo-1600210492486-724fe5c67fb0" },
  { id: 13, name: "Минималистичный кошелёк из экокожи", category: "Аксессуары", price: 990, oldPrice: 1800, rating: 4.7, reviews: 328, image: "photo-1627123424574-724758594e93" },
  { id: 14, name: "Беспроводная зарядная станция 3 в 1", category: "Электроника", price: 2390, oldPrice: 4200, rating: 4.8, reviews: 582, badge: "−43%", image: "photo-1598327105666-5b89351aff97" },
  { id: 15, name: "Керамический набор чашек, 2 шт.", category: "Для дома", price: 1350, oldPrice: 2300, rating: 4.9, reviews: 245, image: "photo-1514228742587-6b1558fcca3d" },
  { id: 16, name: "Лёгкая ветровка свободного кроя", category: "Одежда", price: 3290, oldPrice: 5600, rating: 4.7, reviews: 486, image: "photo-1551028719-00167b16eac5" },
  { id: 17, name: "Фитнес-браслет с мониторингом сна", category: "Электроника", price: 1790, oldPrice: 3100, rating: 4.6, reviews: 923, image: "photo-1575311373937-040b8e1fd5b6" },
  { id: 18, name: "Настольное зеркало с подсветкой", category: "Для дома", price: 1990, oldPrice: 3500, rating: 4.8, reviews: 312, badge: "−43%", image: "photo-1618221195710-dd6b41faaea6" },
  { id: 19, name: "Сумка-шопер из плотного хлопка", category: "Аксессуары", price: 890, oldPrice: 1500, rating: 4.7, reviews: 531, image: "photo-1590874103328-eac38a683ce7" },
  { id: 20, name: "Компактная Bluetooth-мышь", category: "Электроника", price: 1290, oldPrice: 2200, rating: 4.8, reviews: 742, image: "photo-1527814050087-3793815479db" },
  { id: 21, name: "Базовая футболка из хлопка", category: "Одежда", price: 1090, oldPrice: 1900, rating: 4.8, reviews: 1380, image: "photo-1521572163474-6864f9cf17ab" },
  { id: 22, name: "Ароматическая свеча с древесными нотами", category: "Для дома", price: 790, oldPrice: 1300, rating: 4.9, reviews: 392, image: "photo-1603006905003-be475563bc59" },
  { id: 23, name: "Чехол-органайзер для путешествий", category: "Аксессуары", price: 1390, oldPrice: 2400, rating: 4.7, reviews: 205, image: "photo-1584917865442-de89df76afd3" },
  { id: 24, name: "Компактная камера моментальной печати", category: "Электроника", price: 5690, oldPrice: 8900, rating: 4.8, reviews: 316, badge: "−36%", image: "photo-1516035069371-29a1b244cc32" },
  { id: 25, name: "Кашемировый шарф на прохладную погоду", category: "Одежда", price: 1890, oldPrice: 3300, rating: 4.8, reviews: 427, image: "photo-1601924994987-69e26d50dc26" },
  { id: 26, name: "Стеклянная бутылка для воды", category: "Для дома", price: 690, oldPrice: 1200, rating: 4.6, reviews: 664, image: "photo-1602143407151-7111542de6e8" },
  { id: 27, name: "Кожаный ремень с лаконичной пряжкой", category: "Аксессуары", price: 1490, oldPrice: 2600, rating: 4.7, reviews: 378, image: "photo-1614179689702-355944cd0918" },
  { id: 28, name: "Наушники-вкладыши с зарядным кейсом", category: "Электроника", price: 1990, oldPrice: 3600, rating: 4.8, reviews: 1190, badge: "Хит продаж", image: "photo-1606220945770-b5b6c2c55bf1" },
  { id: 29, name: "Кашпо для комнатных растений", category: "Для дома", price: 950, oldPrice: 1600, rating: 4.9, reviews: 173, image: "photo-1485955900006-10f4d324d411" },
  { id: 30, name: "Лёгкие беговые кроссовки", category: "Одежда", price: 3890, oldPrice: 6400, rating: 4.8, reviews: 819, badge: "−39%", image: "photo-1552346154-21d32810aba3" },
  { id: 31, name: "Кольцо с минималистичным дизайном", category: "Аксессуары", price: 1290, oldPrice: 2100, rating: 4.8, reviews: 242, image: "photo-1605100804763-247f67b3557e" },
  { id: 32, name: "Складная подставка для ноутбука", category: "Электроника", price: 1590, oldPrice: 2700, rating: 4.7, reviews: 583, image: "photo-1527864550417-7fd91fc51a46" },
  { id: 33, name: "Декоративная подушка с фактурным узором", category: "Для дома", price: 1190, oldPrice: 2000, rating: 4.8, reviews: 291, image: "photo-1584100936595-c0654b55a2e2" },
  { id: 34, name: "Рубашка свободного кроя", category: "Одежда", price: 2490, oldPrice: 4100, rating: 4.7, reviews: 504, image: "photo-1598033129183-c4f50c736f10" },
  { id: 35, name: "Термокружка для горячих напитков", category: "Для дома", price: 1090, oldPrice: 1900, rating: 4.8, reviews: 761, image: "photo-1495474472287-4d71bcdd2085" },
  { id: 36, name: "Компактный внешний аккумулятор", category: "Электроника", price: 2190, oldPrice: 3700, rating: 4.8, reviews: 938, image: "photo-1609091839311-d5365f9ff1c5" },
];

const extraProducts: Array<Pick<Product, "name" | "category" | "price">> = [
  { name: "Наушники с мягкими амбушюрами", category: "Электроника", price: 1880 },
  { name: "Компактный проектор для дома", category: "Электроника", price: 3280 },
  { name: "Смарт-часы с ремешком из силикона", category: "Электроника", price: 2680 },
  { name: "Настольный вентилятор с USB", category: "Электроника", price: 680 },
  { name: "Портативный SSD-накопитель", category: "Электроника", price: 2180 },
  { name: "Игровая мышь с RGB-подсветкой", category: "Электроника", price: 1080 },
  { name: "Складные наушники для путешествий", category: "Электроника", price: 1480 },
  { name: "Веб-камера с автофокусом", category: "Электроника", price: 1280 },
  { name: "Мини-штатив для смартфона", category: "Электроника", price: 480 },
  { name: "Ретро-радио с Bluetooth", category: "Электроника", price: 1680 },
  { name: "Светодиодная лента для комнаты", category: "Электроника", price: 580 },
  { name: "Беспроводной дверной звонок", category: "Электроника", price: 780 },
  { name: "Электронная книга с подсветкой", category: "Электроника", price: 4980 },
  { name: "Петличный микрофон для смартфона", category: "Электроника", price: 880 },
  { name: "Многофункциональный USB-хаб", category: "Электроника", price: 680 },
  { name: "Умная розетка с таймером", category: "Электроника", price: 380 },
  { name: "Беспроводной геймпад для ПК", category: "Электроника", price: 1580 },
  { name: "Лампа для видеозвонков", category: "Электроника", price: 780 },
  { name: "Электрическая кофемолка", category: "Для дома", price: 1480 },
  { name: "Набор стеклянных контейнеров", category: "Для дома", price: 980 },
  { name: "Органайзер для рабочего стола", category: "Для дома", price: 580 },
  { name: "Многоразовый валик для одежды", category: "Для дома", price: 280 },
  { name: "Набор кухонных ножей", category: "Для дома", price: 1280 },
  { name: "Складная сушилка для посуды", category: "Для дома", price: 780 },
  { name: "Мягкий коврик для ванной", category: "Для дома", price: 580 },
  { name: "Набор хлопковых полотенец", category: "Для дома", price: 880 },
  { name: "Декоративная гирлянда с тёплым светом", category: "Для дома", price: 480 },
  { name: "Подставка для книг из дерева", category: "Для дома", price: 680 },
  { name: "Компактный ручной отпариватель", category: "Для дома", price: 1880 },
  { name: "Набор керамических тарелок", category: "Для дома", price: 1580 },
  { name: "Плетёная корзина для хранения", category: "Для дома", price: 980 },
  { name: "Светильник с датчиком движения", category: "Для дома", price: 580 },
  { name: "Форма для выпечки с антипригарным покрытием", category: "Для дома", price: 680 },
  { name: "Компактный ручной блендер", category: "Для дома", price: 1380 },
  { name: "Дорожный несессер с отделениями", category: "Аксессуары", price: 580 },
  { name: "Кросс-боди сумка на каждый день", category: "Аксессуары", price: 1680 },
  { name: "Картхолдер из натуральной кожи", category: "Аксессуары", price: 780 },
  { name: "Металлическая оправа для очков", category: "Аксессуары", price: 980 },
  { name: "Шёлковый платок с принтом", category: "Аксессуары", price: 680 },
  { name: "Кепка с регулируемым ремешком", category: "Аксессуары", price: 580 },
  { name: "Ремешок для умных часов", category: "Аксессуары", price: 380 },
  { name: "Серьги-кольца минималистичного дизайна", category: "Аксессуары", price: 480 },
  { name: "Компактный складной зонт", category: "Аксессуары", price: 880 },
  { name: "Чехол для паспорта и документов", category: "Аксессуары", price: 480 },
  { name: "Текстильный пояс с металлической пряжкой", category: "Аксессуары", price: 580 },
  { name: "Набор заколок для волос", category: "Аксессуары", price: 280 },
  { name: "Спортивная сумка с отделением для обуви", category: "Аксессуары", price: 1480 },
  { name: "Кулон на тонкой цепочке", category: "Аксессуары", price: 680 },
  { name: "Тёплые домашние тапочки", category: "Одежда", price: 680 },
  { name: "Хлопковая рубашка в полоску", category: "Одежда", price: 1880 },
  { name: "Базовый свитшот свободного кроя", category: "Одежда", price: 2180 },
  { name: "Льняные шорты на лето", category: "Одежда", price: 1280 },
  { name: "Мягкий кардиган на пуговицах", category: "Одежда", price: 2480 },
  { name: "Спортивные легинсы с высокой посадкой", category: "Одежда", price: 1180 },
  { name: "Трикотажное платье на каждый день", category: "Одежда", price: 2280 },
  { name: "Лёгкая хлопковая пижама", category: "Одежда", price: 1680 },
  { name: "Вязаная шапка с отворотом", category: "Одежда", price: 780 },
  { name: "Джинсовая куртка классического кроя", category: "Одежда", price: 2980 },
  { name: "Удобные сандалии для прогулок", category: "Одежда", price: 1580 },
  { name: "Кожаные лоферы на каждый день", category: "Одежда", price: 2680 },
  { name: "Спортивная футболка быстрого высыхания", category: "Одежда", price: 880 },
  { name: "Длинный хлопковый кардиган", category: "Одежда", price: 2380 },
  { name: "Набор носков из мягкого хлопка", category: "Одежда", price: 380 },
  { name: "Кожаные перчатки на прохладную погоду", category: "Одежда", price: 1180 },
  { name: "Лёгкий жилет с карманами", category: "Одежда", price: 1980 },
  { name: "Юбка миди со складками", category: "Одежда", price: 1780 },
  { name: "Беспроводной сканер штрихкодов", category: "Электроника", price: 1880 },
  { name: "Портативный фотопринтер для смартфона", category: "Электроника", price: 3280 },
  { name: "Настольная подставка для наушников", category: "Электроника", price: 580 },
  { name: "Компактный диктофон с шумоподавлением", category: "Электроника", price: 1280 },
  { name: "Зарядный кабель с магнитным коннектором", category: "Электроника", price: 280 },
  { name: "Сенсорный ночник с регулировкой яркости", category: "Для дома", price: 680 },
  { name: "Набор многоразовых кухонных салфеток", category: "Для дома", price: 380 },
  { name: "Керамический чайник с ситечком", category: "Для дома", price: 1180 },
  { name: "Настенный держатель для ключей", category: "Для дома", price: 480 },
  { name: "Термос из нержавеющей стали", category: "Для дома", price: 980 },
  { name: "Набор дорожных флаконов для косметики", category: "Аксессуары", price: 280 },
  { name: "Компактный кошелёк на молнии", category: "Аксессуары", price: 680 },
  { name: "Хлопковая панама с широкими полями", category: "Аксессуары", price: 580 },
  { name: "Тёплая флисовая толстовка", category: "Одежда", price: 1880 },
  { name: "Рубашка из мягкого льна", category: "Одежда", price: 1980 },
  { name: "Базовый топ на тонких бретелях", category: "Одежда", price: 580 },
  { name: "Компактный внешний микрофон для камеры", category: "Электроника", price: 1480 },
  { name: "Настольный календарь из дерева", category: "Для дома", price: 480 },
  { name: "Текстильная косметичка с ручкой", category: "Аксессуары", price: 580 },
  { name: "Лёгкие кеды из дышащей ткани", category: "Одежда", price: 1780 },
];

const baseProducts: Product[] = [
  ...featuredProducts,
  ...extraProducts.map((product, index) => {
    const categoryPhotos = featuredProducts.filter(
      (featured) => featured.category === product.category,
    );

    return {
      ...product,
      id: featuredProducts.length + index + 1,
      oldPrice: Math.round((product.price * 1.55) / 10) * 10,
      rating: Number((4.5 + ((index * 7) % 5) / 10).toFixed(1)),
      reviews: 84 + ((index * 137) % 1900),
      image: categoryPhotos[index % categoryPhotos.length].image,
    };
  }),
];

const catalogProducts: Product[] = baseProducts.map((product, index) => {
  const nameZh = productNamesZh[index];

  if (!nameZh) {
    throw new Error(`Missing Chinese product name for product ${product.id}.`);
  }

  return { ...product, nameZh };
});

export const products: Product[] = [
  ...catalogProducts,
  ...Array.from({ length: 300 }, (_, index) => {
    const product = catalogProducts[index % catalogProducts.length];
    const variant = Math.floor(index / catalogProducts.length) + 2;
    const price = product.price + ((index % 7) - 3) * 20;

    return {
      ...product,
      id: catalogProducts.length + index + 1,
      name: `${product.name} — вариант ${variant}`,
      nameZh: `${product.nameZh}（款式${variant}）`,
      price,
      oldPrice: Math.round((price * 1.55) / 10) * 10,
      reviews: product.reviews + index + 1,
    };
  }),
];

export const categories = ["Все товары", "Электроника", "Для дома", "Одежда", "Аксессуары"];
export const LOAD_MORE_COUNT = 300;
