import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Tooltip } from "antd";

import {
  FaBars,
  FaTimes,
  FaHome,
  FaUsers,
  FaChevronDown,
  FaRegListAlt,
  FaWpforms,
  FaDatabase,
  FaFileUpload,
  FaTrophy,
  FaCalendarAlt,
  FaUserTie,
  FaSun,
  FaMoon
} from "react-icons/fa";

import {
  MdChecklist,
  MdCloudUpload,
  MdCoPresent,
  MdEmail,
  MdEmojiEvents,
  MdEventNote,
  MdMarkUnreadChatAlt,
  MdOutlineCalendarMonth,
  MdOutlineDashboardCustomize,
  MdOutlinePermMedia,
  MdOutlineSettings,
  MdMenuBook,
  MdPriceChange,
  MdQrCodeScanner,
  MdSpaceDashboard,
} from "react-icons/md";
import { AiFillNotification, AiTwotoneFileExclamation } from "react-icons/ai";
import {
  BsCurrencyRupee,
  BsExplicitFill,
  BsFillCCircleFill,
  BsFillExplicitFill,
  BsRCircleFill,
} from "react-icons/bs";
import { GiNewspaper } from "react-icons/gi";
import styles from "./Sidebar.module.css";
import { FaRupeeSign, FaTable } from "react-icons/fa6";
import { HiOutlineViewGridAdd } from "react-icons/hi";

const routes = [
  {
    path: "/home",
    name: "Home",
    icon: <FaHome />,
    allowedRoles: [
      "Admin",
      /* "Student Secretary",
      "Faculty Advisory",
      "Co Curricular Coordinator", */
    ],
  },
  {
    path: "/why-join-us",
    name: "Why Join Us",
    icon: <FaRegListAlt />,
    allowedRoles: [
      "Admin",
    ],
  },
  {
    path: "/admin-dashboard",
    name: "Dashboard",
    icon: <MdOutlineDashboardCustomize />,
    allowedRoles: ["Admin"],
  },

  /* {
    path: "/COORD",
    name: "Co Curricular",
    icon: <BsFillCCircleFill />,
    allowedRoles: ["Co Curricular Coordinator"],
    subRoutes: [
      {
        path: "/Co-Curricular-Coordinator-dashboard",
        name: "Dashboard",
        icon: <MdSpaceDashboard />,
      },
      {
        path: "/add-budget",
        name: "Add Budget / Requests",
        icon: <BsCurrencyRupee />,
      },
      {
        path: "/registered-entities-coord",
        name: "Registered Entities",
        icon: <MdEventNote />,
      },
      {
        path: "/proposed-calendar-coord",
        name: "Calendars",
        icon: <MdEventNote />,
      },
    ],
  },
  {
    path: "/Executive",
    name: "EDM",
    icon: <BsFillExplicitFill />,
    allowedRoles: ["Event Data Manager"],
    subRoutes: [
      {
        path: "/event-data-manager-dashboard",
        name: "Dashboard",
        icon: <MdEventNote />,
      },
      {
        path: "/event-data-manager-add-event",
        name: "Add Event",
        icon: <MdEventNote />,
      },
    ],
  }, */

  {
    path: "/",
    name: "Renewal/New Entity",
    icon: <HiOutlineViewGridAdd />,
    allowedRoles: ["Admin"],
    subRoutes: [
      {
        path: "/entityTable",
        name: "Entity Request",
        icon: <BsExplicitFill />,
        allowedRoles: ["Admin"],
      },
      {
        path: "/registered-entities",
        name: "Registered Entities",
        icon: <BsRCircleFill />,
        allowedRoles: ["Admin"],
      },
    ],
  },

  {
    path: "/file-manager",
    name: "Events",
    icon: <MdEventNote />,
    allowedRoles: ["Admin"],
    subRoutes: [
      {
        path: "/event-approval-request",
        name: "Event Approvals",
        icon: <MdEventNote />,
        allowedRoles: ["Admin"],
      },

      {
        path: "/proposed-calender-admin-table",
        name: "Proposed Calender",
        icon: <MdOutlineCalendarMonth />,
        allowedRoles: ["Admin"],
      },
      {
        path: "/post-events-list-admin",
        name: "Post Event list",
        icon: <MdEmojiEvents />,
        allowedRoles: ["Admin"],
      },
    ],
  },

  {
    path: "membership-and-cluster",
    name: "Membership & Cluster",
    icon: <FaUsers />,
    allowedRoles: ["Admin"],
  },

  {
    path: "/notification-create-feature-news-admin",
    name: "Notification Center",
    icon: <AiFillNotification />,
    allowedRoles: ["Admin"],
  },
  {
    path: "/event-attendance-list",
    name: "Event Attendance List",
    icon: <MdChecklist />,
    allowedRoles: ["Admin"],
  },

  /* {
    path: "/student-secretary-dashboard",
    name: "Dashboard",
    icon: <MdOutlineDashboardCustomize />,
    allowedRoles: ["Student Secretary"],
  }, */
  {
    path: "/sop",
    name: "SOP & Formats",
    icon: <MdMenuBook />,
    allowedRoles: ["Admin" /*, "Student Secretary", "Faculty Advisory"*/],
    subRoutes: [
      {
        path: "/sop/overview",
        name: "Overview",
        icon: <MdOutlineDashboardCustomize />,
      },
      {
        path: "/sop/phase/1",
        name: "Phase 1: Activity Proposal",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/2",
        name: "Phase 2: Venue Booking",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/3",
        name: "Phase 3: Creatives & Branding",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/4",
        name: "Phase 4: Media Coverage",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/5",
        name: "Phase 5: Hospitality",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/6",
        name: "Phase 6: Transport",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/7",
        name: "Phase 7: Standees & Frames",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/8",
        name: "Phase 8: Venue Readiness",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/9",
        name: "Phase 9: Purchase Process",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/phase/10",
        name: "Phase 10: Hostel & Mess",
        icon: <MdChecklist />,
      },
      {
        path: "/sop/download",
        name: "Download Complete SOP (PDF)",
        icon: <MdCloudUpload />,
      },
      {
        path: "/sop/templates",
        name: "Templates & Formats",
        icon: <MdEventNote />,
      },
    ],
  },
  /* {
    path: "/mark-attendance",
    name: "Event Attendance",
    icon: <MdCoPresent />,
    allowedRoles: ["Student Secretary"],
  },

  {
    path: "/",
    name: "Faculty Advisory",
    icon: <FaUserTie />,
    allowedRoles: ["Faculty Advisory"],
    subRoutes: [
      {
        path: "/faculty-advisory-dashboard",
        name: "Dashboard",
        icon: <MdOutlineDashboardCustomize />,
        allowedRoles: ["Faculty Advisory"],
      },
    ],
  },
  {
    path: "/",
    name: "Events",
    icon: <AiTwotoneFileExclamation />,
    allowedRoles: ["Faculty Advisory"],
    subRoutes: [
      {
        path: "/proposed-calendarby-secretary",
        name: "Proposed Calendar",
        icon: <FaCalendarAlt />,
        allowedRoles: ["Faculty Advisory"],
      },
      {
        path: "/publishEvent",
        name: "Publish Your Event",
        icon: <MdEmojiEvents />,
        allowedRoles: ["Faculty Advisory"],
      },
      {
        path: "/post-event-form-faculty",
        name: "Post Event Form",
        icon: <MdEmojiEvents />,
        allowedRoles: ["Faculty Advisory"],
      },
    ],
  },

  {
    path: "/media-request",
    name: "Media Request",
    icon: <FaWpforms />,
    allowedRoles: ["Faculty Advisory"],
  },

  {
    path: "/media-update-request",
    name: "Media Update",
    icon: <MdOutlinePermMedia />,
    allowedRoles: ["Student Secretary"],
  },
  {
    path: "/registered-members-list",
    name: "Registered Members",
    icon: <FaUsers />,
    allowedRoles: ["Student Secretary"],
  }, */

  {
    path: "/email/email-service",
    name: "Email",
    icon: <MdEmail />,
    allowedRoles: ["Admin"],
  },

  {
    path: "/my-profile",
    name: "Profile",
    icon: <FaUserTie />,
    allowedRoles: ["Admin", /*"Student Secretary", "Faculty Advisory", "Co Curricular Coordinator", "Event Data Manager"*/],
  },

  {
    path: "/configuration",
    name: "Settings",
    icon: <MdOutlineSettings />,
    allowedRoles: ["Admin"],
  },
  /* {
    path: "/join-whatsapp-group",
    name: "Join Us",
    icon: <MdMarkUnreadChatAlt />,
    allowedRoles: ["Student Secretary", "Faculty Advisory"],
  }, */
  {
    path: "/club-dashboard",
    name: "Dashboard",
    icon: <MdOutlineDashboardCustomize />,
    allowedRoles: ["Club"],
  },
  {
    path: "/department-dashboard",
    name: "Dashboard",
    icon: <MdOutlineDashboardCustomize />,
    allowedRoles: ["Department"],
  },
  {
    path: "/data-analyst-dashboard",
    name: "DA Dashboard",
    icon: <MdOutlineDashboardCustomize />,
    allowedRoles: ["Data Analyst", "Data analyst", "Event Data Manager"],
  },
  {
    path: "/event-publication",
    name: "Event Publication",
    icon: <MdEmojiEvents />,
    allowedRoles: ["Club", "Department"],
  },
  {
    path: "/club-profile",
    name: "Profile",
    icon: <FaUserTie />,
    allowedRoles: ["Club", "Data Analyst", "Data analyst"],
  },
];

const SidebarMenu = ({ route, isOpen, setIsOpen, isMobile = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMobile) {
      setIsOpen(true);
    }
  };

  useEffect(() => {
    if (!isOpen && !isMobile) {
      setIsMenuOpen(false);
    }
  }, [isOpen, isMobile]);

  return (
    <div className={isMobile ? styles.mobileMenuWrapper : styles.menuWrapper}>
      <div
        className={`${isMobile ? styles.mobileMenuItem : styles.menuItem} ${isMenuOpen ? styles.active : ""}`}
        onClick={toggleMenu}
      >
        <div className={styles.menuItemContent}>
          <div className={styles.iconWrapper}>{route.icon}</div>
          {(isOpen || isMobile) && (
            <div className={styles.linkText}>
              {route.name}
            </div>
          )}
        </div>
        {(isOpen || isMobile) && (
          <div className={`${styles.arrowIcon} ${isMenuOpen ? styles.open : ""}`}>
            <FaChevronDown />
          </div>
        )}
      </div>

      {isMenuOpen && (
        <div className={isMobile ? styles.mobileSubMenu : styles.subMenu}>
          {route.subRoutes.map((subRoute, i) => (
            <NavLink
              to={subRoute.path}
              key={i}
              className={({ isActive }) =>
                `${isMobile ? styles.mobileSubMenuItem : styles.subMenuItem} ${isActive ? styles.activeSubItem : ""}`
              }
            >
              <div className={styles.subMenuIcon}>{subRoute.icon}</div>
              <div className={styles.subMenuText}>{subRoute.name}</div>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

export const getSidebarItems = () => {
  const [userRole, setUserRole] = useState("");
  const [isCoordinatorActive, setIsCoordinatorActive] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setUserRole(user?.role_name || "");
    setIsCoordinatorActive(user?.is_cordinator === "active");
  }, []);

  const updatedRoutes = routes.map((route) => {
    if (route.path === "/COORD") {
      if (userRole === "Faculty Advisory" && isCoordinatorActive) {
        return {
          ...route,
          allowedRoles: [...route.allowedRoles, "Faculty Advisory"],
          subRoutes: route.subRoutes.map((subRoute) => ({
            ...subRoute,
            allowedRoles: [
              ...(subRoute.allowedRoles || []),
              "Faculty Advisory",
            ],
          })),
        };
      }
    }
    return route;
  });

  const filteredRoutes = updatedRoutes.filter((route) =>
    route.allowedRoles?.includes(userRole)
  );

  return filteredRoutes.map((route, index) => {
    if (route.subRoutes) {
      return (
        <SidebarMenu
          key={index}
          setIsOpen={setIsOpen}
          route={route}
          isOpen={true}
          isMobile={true}
        />
      );
    }

    return (
      <NavLink
        to={route.path}
        key={index}
        className={({ isActive }) =>
          `${styles.mobileNavLink} ${isActive ? styles.activeLink : ""}`
        }
      >
        <div className={styles.iconWrapper}>{route.icon}</div>
        <div className={styles.linkText}>{route.name}</div>
      </NavLink>
    );
  });
};

const SideBar = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true); // Open by default for Admin Dashboard redesign
  const [userRole, setUserRole] = useState("");
  const [userName, setUserName] = useState("");
  const [isCoordinatorActive, setIsCoordinatorActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setUserRole(user?.role_name || "");
    setUserName(user?.user_name || "");
    setIsCoordinatorActive(user?.is_cordinator === "active");

    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const updatedRoutes = routes.map((route) => {
    if (route.path === "/COORD") {
      if (userRole === "Faculty Advisory" && isCoordinatorActive) {
        return {
          ...route,
          allowedRoles: [...route.allowedRoles, "Faculty Advisory"],
          subRoutes: route.subRoutes.map((subRoute) => ({
            ...subRoute,
            allowedRoles: [
              ...(subRoute.allowedRoles || []),
              "Faculty Advisory",
            ],
          })),
        };
      }
    }
    return route;
  });

  const filteredRoutes = updatedRoutes.filter((route) =>
    route.allowedRoles?.includes(userRole)
  );

  const toggle = () => setIsOpen(!isOpen);

  if (isMobile) {
    return null;
  }

  return (
    <div className={styles.mainContainer}>
      <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logoContainer}>
            {isOpen && (
              <div className={styles.logoWrap}>
                <div className={styles.logoIcon}><MdOutlineDashboardCustomize /></div>
                <div className={styles.logoText}>
                  {userRole === "Club" ? "Club Dashboard" : userRole === "Department" ? "Department Dashboard" : userRole === "Data Analyst" ? "Data Analyst Dashboard" : "Admin Dashboard"}
                </div>
              </div>
            )}
          </div>
          <div className={styles.toggleButton} onClick={toggle}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>

        <div className={styles.routesContainer}>
          {filteredRoutes.map((route, index) => {
            if (route.subRoutes) {
              return (
                <SidebarMenu
                  key={index}
                  setIsOpen={setIsOpen}
                  route={route}
                  isOpen={isOpen}
                />
              );
            }

            return (
              <Tooltip title={!isOpen ? route.name : ""} placement="right" key={index}>
                <NavLink
                  to={route.path}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.activeLink : ""}`
                  }
                >
                  <div className={styles.iconWrapper}>
                    {route.icon}
                  </div>
                  {isOpen && (
                    <div className={styles.linkText}>
                      {route.name}
                    </div>
                  )}
                </NavLink>
              </Tooltip>
            );
          })}
        </div>

        <div className={styles.sidebarFooter}>
          {isOpen && (
            <div className={styles.userInfo}>
              <div className={styles.userAvatar}>
                {userName ? userName.charAt(0).toUpperCase() : "U"}
              </div>
              <div className={styles.userDetails}>
                <div className={styles.userName}>{userName || "User"}</div>
                <div className={styles.userRole}>{userRole || "Student"}</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <main className={styles.mainContent}>{children}</main>
    </div>
  );
};

export default SideBar;
