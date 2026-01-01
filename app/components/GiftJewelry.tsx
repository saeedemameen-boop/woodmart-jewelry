import Image from 'next/image';
import Link from 'next/link';
import styles from './GiftJewelry.module.css';
import ProductCard from './ProductCard';

const giftProducts = [
    {
        id: 201,
        name: 'انگشتر مدل شماره ۱',
        image: '/images/diamond-ring.png',
        price: '۲,۸۰۰,۰۰۰',
        rating: 5,
    },
    {
        id: 202,
        name: 'انگشتر مدل شماره ۴',
        image: '/images/gold-bracelet.png',
        price: '۳,۵۰۰,۰۰۰',
        rating: 4,
    },
    {
        id: 203,
        name: 'انگشتر مدل شماره ۳',
        image: '/images/diamond-ring.png',
        price: '۲,۴۰۰,۰۰۰',
        oldPrice: '۲,۸۰۰,۰۰۰',
        rating: 5,
        discount: '۱۵٪',
    },
    {
        id: 204,
        name: 'انگشتر مدل شماره ۳',
        image: '/images/gold-bracelet.png',
        price: '۵,۱۰۰,۰۰۰',
        rating: 4,
    },
];

export default function GiftJewelry() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.titleWrapper}>
                        <h2 className={styles.title}>جواهرات کادویی</h2>
                        <div className={styles.icon}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <polyline points="20 12 20 22 4 22 4 12"></polyline>
                                <rect x="2" y="7" width="20" height="5"></rect>
                                <line x1="12" y1="22" x2="12" y2="7"></line>
                                <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
                                <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={styles.banner}>
                        <div className={styles.bannerContent}>
                            <h3 className={styles.bannerTitle}>جواهرات کادویی</h3>
                            <span className={styles.bannerSubtitle}>Gift Jewelry</span>
                            <p className={styles.bannerText}>
                                بهترین هدیه برای عزیزانتان
                            </p>
                            <Link href="/category/gifts" className={styles.bannerBtn}>
                                مشاهده همه
                            </Link>
                        </div>
                        <div className={styles.bannerImage}>
                            <Image
                                src="/images/gold-earrings.png"
                                alt="جواهرات کادویی"
                                width={180}
                                height={180}
                            />
                        </div>
                    </div>

                    <div className={styles.grid}>
                        {giftProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
