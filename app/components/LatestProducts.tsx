'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import styles from './LatestProducts.module.css';

const tabs = ['گردنبند ها', 'دستبند ها', 'گوشواره ها'];

const allProducts = {
    'گردنبند ها': [
        { id: 301, name: 'گردنبند مدل شماره ۶', image: '/images/gold-necklace.png', price: '۴,۲۰۰,۰۰۰', rating: 5 },
        { id: 302, name: 'گردنبند مدل شماره ۵', image: '/images/gold-necklace.png', price: '۳,۵۰۰,۰۰۰', oldPrice: '۴,۰۰۰,۰۰۰', rating: 4, discount: '۱۲٪' },
        { id: 303, name: 'گردنبند مدل شماره ۴', image: '/images/gold-necklace.png', price: '۵,۸۰۰,۰۰۰', rating: 5 },
        { id: 304, name: 'گردنبند مدل شماره ۷', image: '/images/gold-necklace.png', price: '۲,۵۰۰,۰۰۰', rating: 4 },
        { id: 305, name: 'انگشتر مدل شماره ۸', image: '/images/diamond-ring.png', price: '۲,۵۰۰,۰۰۰', rating: 5 },
    ],
    'دستبند ها': [
        { id: 401, name: 'دستبند مدل شماره ۱', image: '/images/gold-bracelet.png', price: '۲,۱۰۰,۰۰۰', rating: 5 },
        { id: 402, name: 'دستبند مدل شماره ۲', image: '/images/gold-bracelet.png', price: '۳,۲۰۰,۰۰۰', rating: 4 },
        { id: 403, name: 'دستبند مدل شماره ۳', image: '/images/gold-bracelet.png', price: '۴,۵۰۰,۰۰۰', oldPrice: '۵,۰۰۰,۰۰۰', rating: 5, discount: '۱۰٪' },
        { id: 404, name: 'دستبند مدل شماره ۴', image: '/images/gold-bracelet.png', price: '۱,۸۰۰,۰۰۰', rating: 3 },
        { id: 405, name: 'دستبند مدل شماره ۵', image: '/images/gold-bracelet.png', price: '۲,۹۰۰,۰۰۰', rating: 4 },
    ],
    'گوشواره ها': [
        { id: 501, name: 'گوشواره مدل شماره ۱', image: '/images/gold-earrings.png', price: '۱,۵۰۰,۰۰۰', rating: 5 },
        { id: 502, name: 'گوشواره مدل شماره ۲', image: '/images/gold-earrings.png', price: '۲,۳۰۰,۰۰۰', rating: 4 },
        { id: 503, name: 'گوشواره مدل شماره ۳', image: '/images/gold-earrings.png', price: '۱,۹۰۰,۰۰۰', oldPrice: '۲,۲۰۰,۰۰۰', rating: 5, discount: '۱۴٪' },
        { id: 504, name: 'گوشواره مدل شماره ۴', image: '/images/gold-earrings.png', price: '۳,۱۰۰,۰۰۰', rating: 4 },
        { id: 505, name: 'گوشواره مدل شماره ۵', image: '/images/gold-earrings.png', price: '۲,۷۰۰,۰۰۰', rating: 5 },
    ],
};

export default function LatestProducts() {
    const [activeTab, setActiveTab] = useState('گردنبند ها');

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.titleWrapper}>
                        <div className={styles.tabs}>
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className={styles.titleContent}>
                            <h2 className={styles.title}>آخرین محصولات</h2>
                            <div className={styles.icon}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <rect x="3" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="14" width="7" height="7"></rect>
                                    <rect x="3" y="14" width="7" height="7"></rect>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.grid}>
                    {allProducts[activeTab as keyof typeof allProducts].map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
