import React from "react";
import styles from "./dashboard.module.css";

export const metadata = {
  title: "Dashboard",
  description: "User dashboard overview",
};

export default function DashboardPage() {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>My Portfolio</div>
        <nav className={styles.nav}>
          <a href="/" className={styles.navLink} aria-current="page">
            Home
          </a>
          <a href="/dashboard" className={styles.navLink}>
            Dashboard
          </a>
          <a href="/products" className={styles.navLink}>
            Products
          </a>
          <a href="/contact" className={styles.navLink}>
            Contact
          </a>
        </nav>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Dashboard</h1>
            <p className={styles.subtitle}>Overview of your site metrics and recent activity.</p>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.btn}>New</button>
          </div>
        </header>

        <section className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.cardTitle}>Visitors</div>
            <div className={styles.cardValue}>1,234</div>
          </div>
          <div className={styles.card}>
            <div className={styles.cardTitle}>Orders</div>
            <div className={styles.cardValue}>32</div>
          </div>
          <div className={styles.card}>
            <div className={styles.cardTitle}>Revenue</div>
            <div className={styles.cardValue}>$4,520</div>
          </div>
          <div className={styles.card}>
            <div className={styles.cardTitle}>Conversion</div>
            <div className={styles.cardValue}>2.4%</div>
          </div>
        </section>

        <section className={styles.grid}>
          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>Traffic (last 7 days)</h3>
            <div className={styles.placeholder}>[Chart Placeholder]</div>
          </div>

          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>Recent Activity</h3>
            <ul className={styles.activityList}>
              <li>Order #1024 placed</li>
              <li>New user signed up: jane@example.com</li>
              <li>Product "Alpha" updated</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
