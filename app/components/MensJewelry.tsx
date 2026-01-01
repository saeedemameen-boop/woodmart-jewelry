import Image from 'next/image';
import Link from 'next/link';
import styles from './MensJewelry.module.css';
import ProductCard from './ProductCard';

const mensProducts = [
    {
        id: 101,
        name: 'انگشتر مدل شماره ۸',
        image: '/images/mens-ring.png',
        price: '۲,۵۰۰,۰۰۰',
        rating: 5,
    },
    {
        id: 102,
        name: 'انگشتر مدل شماره ۷',
        image: '/images/gold-bracelet.png',
        price: '۲,۵۰۰,۰۰۰',
        rating: 4,
    },
    {
        id: 103,
        name: 'گردنبند مدل شماره ۴',
        image: '/images/gold-necklace.png',
        price: '۲,۵۰۰,۰۰۰',
        rating: 5,
    },
    {
        id: 104,
        name: 'گردنبند مدل شماره ۳',
        image: '/images/gold-necklace.png',
        price: '۴۵,۰۰۰,۰۰۰',
        rating: 3,
    },
];

export default function MensJewelry() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.titleWrapper}>
                        <h2 className={styles.title}>جواهرات مردانه</h2>
                        <div className={styles.icon}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="12" cy="8" r="5" />
                                <path d="M3 21 L12 21 L12 13" />
                                <path d="M21 21 L12 21" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={styles.grid}>
                        {mensProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className={styles.banner}>
                        <div className={styles.bannerContent}>
                            <h3 className={styles.bannerTitle}>جواهرات مردانه</h3>
                            <span className={styles.bannerSubtitle}>Men&apos;s Jewelry</span>
                            <Link href="/category/mens" className={styles.bannerBtn}>
                                مشاهده همه
                            </Link>
                        </div>
                        <div className={styles.bannerImage}>
                            <Image
                                src="/images/mens-ring.png"
                                alt="جواهرات مردانه"
                                width={200}
                                height={200}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
