import Link from 'next/link';
import styles from './Footer.module.css';

const footerCategories = [
    { name: 'انگشتر ها', href: '/category/rings', icon: '💍' },
    { name: 'گوشواره ها', href: '/category/earrings', icon: '✨' },
    { name: 'گردنبند ها', href: '/category/necklaces', icon: '📿' },
    { name: 'پلاک', href: '/category/pendants', icon: '🏷️' },
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            {/* Category Bar */}
            <div className={styles.categoryBar}>
                <div className="container">
                    <div className={styles.categories}>
                        {footerCategories.map((cat, index) => (
                            <Link key={index} href={cat.href} className={styles.categoryItem}>
                                <span className={styles.categoryIcon}>{cat.icon}</span>
                                <span className={styles.categoryName}>{cat.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className={styles.mainFooter}>
                <div className="container">
                    <div className={styles.footerGrid}>
                        {/* About */}
                        <div className={styles.footerSection}>
                            <h3 className={styles.footerTitle}>درباره وودمارت</h3>
                            <p className={styles.footerText}>
                                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                            </p>
                            <div className={styles.socialLinks}>
                                <a href="#" className={styles.socialLink}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                                        <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4z" />
                                        <circle cx="18.406" cy="5.594" r="1.44" />
                                    </svg>
                                </a>
                                <a href="#" className={styles.socialLink}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                    </svg>
                                </a>
                                <a href="#" className={styles.socialLink}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className={styles.footerSection}>
                            <h3 className={styles.footerTitle}>دسترسی سریع</h3>
                            <ul className={styles.footerLinks}>
                                <li><Link href="/shop">فروشگاه</Link></li>
                                <li><Link href="/about">درباره ما</Link></li>
                                <li><Link href="/contact">تماس با ما</Link></li>
                                <li><Link href="/faq">سوالات متداول</Link></li>
                            </ul>
                        </div>

                        {/* Categories */}
                        <div className={styles.footerSection}>
                            <h3 className={styles.footerTitle}>دسته‌بندی‌ها</h3>
                            <ul className={styles.footerLinks}>
                                <li><Link href="/category/rings">انگشتر</Link></li>
                                <li><Link href="/category/necklaces">گردنبند</Link></li>
                                <li><Link href="/category/earrings">گوشواره</Link></li>
                                <li><Link href="/category/bracelets">دستبند</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className={styles.footerSection}>
                            <h3 className={styles.footerTitle}>تماس با ما</h3>
                            <ul className={styles.contactList}>
                                <li>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                        <circle cx="12" cy="10" r="3"></circle>
                                    </svg>
                                    <span>تهران، خیابان ولیعصر، پلاک ۱۲۳</span>
                                </li>
                                <li>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                    </svg>
                                    <span dir="ltr">۰۲۱-۸۷۶۵۴۳۲۱</span>
                                </li>
                                <li>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                    <span>info@woodmart.ir</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className={styles.copyright}>
                <div className="container">
                    <p>© ۱۴۰۳ جواهری وودمارت. تمامی حقوق محفوظ است.</p>
                </div>
            </div>
        </footer>
    );
}
