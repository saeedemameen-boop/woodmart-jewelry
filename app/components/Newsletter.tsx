'use client';

import { useState } from 'react';
import styles from './Newsletter.module.css';

export default function Newsletter() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle newsletter subscription
        alert('با موفقیت عضو شدید!');
        setEmail('');
    };

    return (
        <section className={styles.newsletter}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <h2 className={styles.title}>عضویت در خبرنامه</h2>
                        <p className={styles.description}>
                            برای تخفیف ویژه روی تمامی جواهرات، کلیک کنید. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                            استفاده از طراحان گرافیک است.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ایمیل خود را وارد کنید..."
                            className={styles.input}
                            required
                        />
                        <button type="submit" className={styles.button}>
                            عضویت
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
