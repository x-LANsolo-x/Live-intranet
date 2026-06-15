import React, { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import styles from "./SOPPortalLayout.module.css";

const DEFAULT_ALLOWED_ROLES = ["Student Secretary", "Admin", "Faculty Advisory"];

const getUserRole = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  return user?.role_name || "";
};

const Breadcrumbs = ({ title }) => {
  return (
    <div className={styles.breadcrumbRow}>
      <div className={styles.breadcrumbs}>Dashboard<span className={styles.breadcrumbSep}>›</span>SOP &amp; Guidelines<span className={styles.breadcrumbSep}>›</span>{title}</div>
    </div>
  );
};

const SopPortalLayout = ({ allowedRoles = DEFAULT_ALLOWED_ROLES }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState("");

  useEffect(() => {
    setRole(getUserRole());
  }, []);

  useEffect(() => {
    if (location.pathname === "/sop" || location.pathname === "/sop/") {
      navigate("/sop/overview", { replace: true });
    }
  }, [location.pathname, navigate]);

  const canAccess = useMemo(() => {
    if (!role) return false;
    return allowedRoles.includes(role);
  }, [allowedRoles, role]);

  if (!canAccess) {
    return (
      <div className={styles.unauthorizedWrap}>
        <div className={styles.unauthorizedCard}>
          <div className={styles.unauthorizedTitle}>Access Restricted</div>
          <div className={styles.unauthorizedText}>This portal is available only to authorized roles.</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.portalShell}>
      <section className={styles.contentPanel}>
        <Outlet context={{ Breadcrumbs }} />
      </section>
    </div>
  );
};

export default SopPortalLayout;
