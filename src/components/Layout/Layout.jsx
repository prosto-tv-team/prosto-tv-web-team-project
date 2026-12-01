import { Link, NavLink, Outlet } from 'react-router-dom';
import { useFavorites } from '../../context/useFavorites';
import styles from './Layout.module.scss';

function Layout() {
  const { favoritesCount } = useFavorites();

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles['header-inner']}>
          <Link to="/" className={styles.logo}>
            ProstoTV
          </Link>

          <nav className={styles.nav} aria-label="Головна навігація">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? `${styles['nav-link']} ${styles['nav-link-active']}`
                  : styles['nav-link']
              }
            >
              Каталог
            </NavLink>

            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                isActive
                  ? `${styles['nav-link']} ${styles['nav-link-active']}`
                  : styles['nav-link']
              }
            >
              Обране
              {favoritesCount > 0 && (
                <span className={styles.badge}>{favoritesCount}</span>
              )}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles['footer-inner']}>
          <p>© 2026 ProstoTV - Навчальний проєкт команди гр. КС-32</p>
          <p className={styles.disclaimer}>
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
