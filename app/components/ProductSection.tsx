import ProductCard from './ProductCard';
import styles from './ProductSection.module.css';

interface Product {
    id: number;
    name: string;
    image: string;
    price: string;
    oldPrice?: string;
    rating: number;
    discount?: string;
}

interface ProductSectionProps {
    title: string;
    subtitle?: string;
    products: Product[];
    showTimer?: boolean;
    bgColor?: 'default' | 'light' | 'dark';
}

export default function ProductSection({
    title,
    subtitle,
    products,
    showTimer = false,
    bgColor = 'default'
}: ProductSectionProps) {
    return (
        <section className={`${styles.section} ${styles[bgColor]}`}>
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.titleWrapper}>
                        {showTimer && (
                            <div className={styles.timerBadges}>
                                <span className={styles.timerBadge}>۲۳</span>
                                <span className={styles.timerSeparator}>:</span>
                                <span className={styles.timerBadge}>۵۹</span>
                                <span className={styles.timerSeparator}>:</span>
                                <span className={styles.timerBadge}>۴۵</span>
                            </div>
                        )}
                        <div className={styles.titleContent}>
                            <h2 className={styles.title}>{title}</h2>
                            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                        </div>
                        <div className={styles.icon}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className={styles.grid}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
