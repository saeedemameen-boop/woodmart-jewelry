import Image from 'next/image';
import styles from './AboutSection.module.css';

export default function AboutSection() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <span className={styles.subtitle}>woodmart jewelry</span>
                        <h2 className={styles.title}>درباره جواهری وودمارت</h2>
                        <p className={styles.description}>
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                            چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی
                            مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه
                            درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری
                            را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد.
                        </p>
                        <button className={styles.button}>
                            تماس با ما
                        </button>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>+۹۸</span>
                            <span className={styles.statLabel}>لورم ایپسوم متن ساختگی</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>+۱۵</span>
                            <span className={styles.statLabel}>لورم ایپسوم متن ساختگی</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
