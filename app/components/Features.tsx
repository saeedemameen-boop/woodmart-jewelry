import React from 'react';
import styles from './Features.module.css';

const features = [
    {
        id: 1,
        icon: 'truck',
        title: 'ارسال به سراسر ایران',
        description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم است.',
    },
    {
        id: 2,
        icon: 'price',
        title: 'تضمین کمترین قیمت محصولات',
        description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم است.',
    },
    {
        id: 3,
        icon: 'design',
        title: 'تضمین خاص ترین طرح',
        description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم است.',
    },
];

const iconMap: { [key: string]: React.ReactNode } = {
    truck: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="20" width="36" height="28" rx="2" />
            <path d="M40 28 L52 28 L60 36 L60 48 L40 48" />
            <circle cx="16" cy="52" r="6" />
            <circle cx="48" cy="52" r="6" />
        </svg>
    ),
    price: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="32" cy="32" r="28" />
            <path d="M32 16 L32 48" />
            <path d="M24 24 L40 24" />
            <path d="M24 40 L40 40" />
            <path d="M20 32 L44 32" />
        </svg>
    ),
    design: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="32 4 40 24 60 24 44 36 52 56 32 44 12 56 20 36 4 24 24 24" />
        </svg>
    ),
};

export default function Features() {
    return (
        <section className={styles.features}>
            <div className="container">
                <div className={styles.grid}>
                    {features.map((feature) => (
                        <div key={feature.id} className={styles.featureItem}>
                            <div className={styles.iconWrapper}>
                                {iconMap[feature.icon]}
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.title}>{feature.title}</h3>
                                <p className={styles.description}>{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
