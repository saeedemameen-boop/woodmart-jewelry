import Categories from "./components/Categories";
import HeroSlider from "./components/HeroSlider";
import Features from "./components/Features";
import ProductSection from "./components/ProductSection";
import Newsletter from "./components/Newsletter";
import MensJewelry from "./components/MensJewelry";
import AboutSection from "./components/AboutSection";
import GiftJewelry from "./components/GiftJewelry";
import LatestProducts from "./components/LatestProducts";

const saleProducts = [
  {
    id: 1,
    name: 'انگشتر مدل شماره ۸',
    image: '/images/diamond-ring.png',
    price: '۲,۵۰۰,۰۰۰',
    oldPrice: '۳,۰۰۰,۰۰۰',
    rating: 5,
    discount: '۱۵٪',
  },
  {
    id: 2,
    name: 'انگشتر مدل شماره ۷',
    image: '/images/gold-bracelet.png',
    price: '۲,۵۰۰,۰۰۰',
    rating: 4,
  },
  {
    id: 3,
    name: 'گردنبند مدل شماره ۴',
    image: '/images/gold-necklace.png',
    price: '۴,۳۰۰,۰۰۰',
    oldPrice: '۵,۰۰۰,۰۰۰',
    rating: 5,
    discount: '۱۰٪',
  },
  {
    id: 4,
    name: 'گردنبند مدل شماره ۳',
    image: '/images/gold-necklace.png',
    price: '۴۵,۰۰۰,۰۰۰',
    rating: 3,
  },
];

export default function Home() {
  return (
    <>
      <Categories />
      <HeroSlider />
      <Features />
      <ProductSection
        title="حراجی های وودمارت"
        products={saleProducts}
        showTimer={true}
        bgColor="dark"
      />
      <LatestProducts />
      <Newsletter />
      <MensJewelry />
      <GiftJewelry />
      <AboutSection />
    </>
  );
}
