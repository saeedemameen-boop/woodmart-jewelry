'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContent}`}>
          <div className={styles.topBarRight}>
            <span>ساعت کاری: ۱۰ الی ۱۲ و ۱۶ الی ۲۲</span>
          </div>
          <div className={styles.topBarLeft}>
            <Link href="/wishlist">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </Link>
            <Link href="/compare">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="17 1 21 5 17 9"></polyline>
                <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                <polyline points="7 23 3 19 7 15"></polyline>
                <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={styles.header}>
        <div className={`container ${styles.headerContent}`}>
          {/* Cart & Phone */}
          <div className={styles.headerLeft}>
            <Link href="/cart" className={styles.cartBtn}>
              <span className={styles.cartBadge}>۰</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className={styles.cartLabel}>تومان</span>
            </Link>
            <a href="tel:02187654321" className={styles.phone}>
              <span className={styles.phoneNumber}>۰۲۱۸۷۶۵۴۳۲۱</span>
              <span className={styles.phoneLabel}>شماره تماس:</span>
            </a>
          </div>

          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>جواهری وودمارت</span>
              <span className={styles.logoSubtitle}>woodmart jewelry</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              <li><Link href="/" className={styles.navLink}>خانه</Link></li>
              <li><Link href="/shop" className={styles.navLink}>فروشگاه</Link></li>
              <li><Link href="/about" className={styles.navLink}>درباره ما</Link></li>
              <li><Link href="/contact" className={styles.navLink}>تماس با ما</Link></li>
              <li className={styles.hasSubmenu}>
                <Link href="/pages" className={styles.navLink}>
                  دسته‌های دیگر
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className={styles.searchOverlay} onClick={() => setSearchOpen(false)}>
          <div className={styles.searchBox} onClick={e => e.stopPropagation()}>
            <input type="text" placeholder="جستجوی محصولات..." />
            <button type="submit">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
