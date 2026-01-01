'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HeroSlider.module.css';

const slides = [
    {
        id: 1,
        image: '/images/hero-ring.png',
        title: 'حراج گالری وودمارت',
        subtitle: 'woodmart jewelry',
        description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.',
        discount: '۱۰٪ تخفیف',
        oldPrice: '۱۸,۵۰۰,۰۰۰',
        newPrice: '۱۵,۵۰۰,۰۰۰',
    },
];

export default function HeroSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className={styles.hero}>
            <div className={styles.slider}>
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
                    >
                        <div className={styles.slideContent}>
                            <div className={styles.textContent}>
                                <span className={styles.subtitle}>{slide.subtitle}</span>
                                <h1 className={styles.title}>{slide.title}</h1>
                                <p className={styles.description}>{slide.description}</p>

                                <div className={styles.priceSection}>
                                    <div className={styles.price}>
                                        <span className={styles.newPrice}>{slide.newPrice} تومان</span>
                                        <span className={styles.oldPrice}>{slide.oldPrice}</span>
                                    </div>
                                    <span className={styles.discountBadge}>{slide.discount}</span>
                                </div>

                                <div className={styles.buttons}>
                                    <Link href="/shop" className={styles.btnPrimary}>
                                        خرید محصول
                                    </Link>
                                </div>
                            </div>

                            <div className={styles.imageContent}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={slide.image}
                                        alt={slide.title}
                                        width={400}
                                        height={400}
                                        priority
                                        className={styles.productImage}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Dots */}
                <div className={styles.dots}>
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
