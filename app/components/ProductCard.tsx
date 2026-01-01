import Image from 'next/image';
import Link from 'next/link';
import styles from './ProductCard.module.css';

interface Product {
    id: number;
    name: string;
    image: string;
    price: string;
    oldPrice?: string;
    rating: number;
    discount?: string;
}

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <span key={i} className={`${styles.star} ${i < rating ? styles.filled : ''}`}>
                    ★
                </span>
            );
        }
        return stars;
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                {product.discount && (
                    <span className={styles.discountBadge}>{product.discount}</span>
                )}
                <Image
                    src={product.image}
                    alt={product.name}
                    width={200}
                    height={200}
                    className={styles.image}
                />
                <div className={styles.actions}>
                    <button className={styles.actionBtn} title="افزودن به علاقه‌مندی">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                    <button className={styles.actionBtn} title="مقایسه">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="17 1 21 5 17 9"></polyline>
                            <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                            <polyline points="7 23 3 19 7 15"></polyline>
                            <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
                        </svg>
                    </button>
                    <button className={styles.actionBtn} title="مشاهده سریع">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </button>
                </div>
            </div>

            <div className={styles.content}>
                <Link href={`/product/${product.id}`} className={styles.name}>
                    {product.name}
                </Link>

                <div className={styles.rating}>
                    {renderStars(product.rating)}
                </div>

                <div className={styles.priceWrapper}>
                    <span className={styles.price}>{product.price} تومان</span>
                    {product.oldPrice && (
                        <span className={styles.oldPrice}>{product.oldPrice}</span>
                    )}
                </div>

                <Link href={`/product/${product.id}`} className={styles.addToCart}>
                    مشاهده محصول
                </Link>
            </div>
        </div>
    );
}
