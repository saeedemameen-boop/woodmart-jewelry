import React from 'react';
import Link from 'next/link';
import styles from './Categories.module.css';

const categories = [
    { id: 1, name: 'انگشتر', icon: 'ring', href: '/category/rings' },
    { id: 2, name: 'ساعت', icon: 'watch', href: '/category/watches' },
    { id: 3, name: 'گل سینه', icon: 'brooch', href: '/category/brooches' },
    { id: 4, name: 'پلاک', icon: 'pendant', href: '/category/pendants' },
    { id: 5, name: 'دستبند', icon: 'bracelet', href: '/category/bracelets' },
    { id: 6, name: 'گردنبند', icon: 'necklace', href: '/category/necklaces' },
    { id: 7, name: 'نیم ست', icon: 'set', href: '/category/sets' },
    { id: 8, name: 'گوشواره', icon: 'earring', href: '/category/earrings' },
];

const iconMap: { [key: string]: React.ReactNode } = {
    ring: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <ellipse cx="32" cy="40" rx="20" ry="16" />
            <ellipse cx="32" cy="24" rx="8" ry="6" />
            <path d="M24 28 Q32 36 40 28" />
        </svg>
    ),
    watch: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="16" y="8" width="32" height="48" rx="4" />
            <circle cx="32" cy="32" r="12" />
            <path d="M32 24 L32 32 L38 36" />
        </svg>
    ),
    brooch: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="32" cy="28" r="16" />
            <circle cx="32" cy="28" r="8" />
            <ellipse cx="20" cy="36" rx="6" ry="4" transform="rotate(-30 20 36)" />
            <ellipse cx="44" cy="36" rx="6" ry="4" transform="rotate(30 44 36)" />
            <ellipse cx="32" cy="50" rx="6" ry="4" />
        </svg>
    ),
    pendant: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M24 8 Q32 4 40 8" />
            <path d="M24 8 L24 20" />
            <path d="M40 8 L40 20" />
            <rect x="20" y="20" width="24" height="36" rx="4" />
            <path d="M28 28 L36 28 M32 28 L32 48" />
        </svg>
    ),
    bracelet: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <ellipse cx="32" cy="32" rx="24" ry="16" />
            <ellipse cx="32" cy="32" rx="18" ry="10" />
            <circle cx="12" cy="32" r="3" />
            <circle cx="52" cy="32" r="3" />
        </svg>
    ),
    necklace: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 16 Q32 56 56 16" />
            <circle cx="32" cy="48" r="8" />
        </svg>
    ),
    set: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="32" cy="24" r="12" />
            <ellipse cx="20" cy="48" rx="8" ry="6" />
            <ellipse cx="44" cy="48" rx="8" ry="6" />
        </svg>
    ),
    earring: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="32" cy="16" r="8" />
            <path d="M32 24 L32 40" />
            <circle cx="32" cy="48" r="6" />
        </svg>
    ),
};

export default function Categories() {
    return (
        <section className={styles.categories}>
            <div className="container">
                <div className={styles.grid}>
                    {categories.map((category) => (
                        <Link key={category.id} href={category.href} className={styles.categoryItem}>
                            <div className={styles.iconWrapper}>
                                {iconMap[category.icon]}
                            </div>
                            <span className={styles.categoryName}>{category.name}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
