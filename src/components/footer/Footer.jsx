import styles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>درباره ما</h3>
          <p>ما یک تیم حرفه‌ای در زمینه آموزش آنلاین هستیم و بهترین دوره‌ها را ارائه می‌دهیم.</p>
        </div>
        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>لینک‌های مفید</h3>
          <ul className={styles.footerList}>
            <li className={styles.footerItem}>دوره‌های آموزشی</li>
            <li className={styles.footerItem}>سوالات متداول</li>
            <li className={styles.footerItem}>تماس با ما</li>
            <li className={styles.footerItem}>حریم خصوصی</li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>تماس با ما</h3>
          <p>ایمیل: info@example.com</p>
          <p>تلفن: 123-456-7890</p>
        </div>
      </div>
      <div className={styles.footerBottom}>
        &copy; {new Date().getFullYear()} تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
};

export default Footer;