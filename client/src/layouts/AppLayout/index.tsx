import { NavLink, Outlet, useNavigate } from "react-router-dom";
import styles from "./styles.module.scss";

export function AppLayout() {
  const navigate = useNavigate();

  // const handleLogout = async () => {
  //   await logout();
  //   navigate("/login", { replace: true });
  // };

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div>
          <div className={styles.brand}>Pokemon Missing letter</div>
        </div>

        <nav className={styles.nav}>
          <NavLink to="/home" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
            Home
          </NavLink>
          {/* <button type="button" className={styles.logout} onClick={handleLogout}>
            Logout
          </button> */}
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
