import { Package, User } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAppSelector } from "@store/hooks";
import styles from "./styles.module.css";

const ProfileLayout = () => {
  const user = useAppSelector((state) => state.auth.user);
  const initials =
    `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase() ||
    "U";

  return (
    <div className={styles.profileShell}>
      <div className={styles.sidebarWrap}>
        <aside className={styles.sidebarCard}>
          {user && (
            <div className={styles.userHeader}>
              <div className={styles.avatarCircle} aria-hidden="true">
                {initials}
              </div>
              <div className={styles.userMeta}>
                <p className={styles.userName}>
                  {user.firstName} {user.lastName}
                </p>
                <p className={styles.userEmail}>{user.email}</p>
              </div>
            </div>
          )}

          <nav className={styles.navList} aria-label="Profile navigation">
            {/* Match the index route exactly so Orders does not activate this link. */}
            <NavLink
              to=""
              end
              className={({ isActive }) =>
                `${styles.navPill} ${isActive ? styles.navPillActive : ""}`.trim()
              }
            >
              <User size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>Account Info</span>
            </NavLink>
            <NavLink
              to="orders"
              className={({ isActive }) =>
                `${styles.navPill} ${isActive ? styles.navPillActive : ""}`.trim()
              }
            >
              <Package size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>Orders</span>
            </NavLink>
          </nav>
        </aside>
      </div>

      <div className={styles.contentWrap}>
        <Outlet />
      </div>
    </div>
  );
};

export default ProfileLayout;
