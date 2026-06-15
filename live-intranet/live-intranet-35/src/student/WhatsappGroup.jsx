"use client";

import { useState, useEffect } from "react";
import styles from "./WhatsappGroup.module.css";
import img1 from "../assets/images/faculty-scanner.png";
import img2 from "../assets/images/secretary-scanner.png";

export default function WhatsAppGroup() {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window !== "undefined") {
      try {
        const userData = JSON.parse(localStorage.getItem("user"));
        if (userData) {
          setUserDetails(userData);
        }
      } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
      }
    }
  }, []);

  const groups = [
    {
      id: 1,
      name: "Entities Faculty Advisor AY 2025-26",
      image: img1,
      qrCode: img1,
    },
    {
      id: 2,
      name: "Entities Secretary AY 2025-26",
      image: img2,
      qrCode: img2,
    },
  ];

  const handleGroupSelect = (group) => {
    setSelectedGroup(group);
  };

  const handleBackToGroups = () => {
    setSelectedGroup(null);
    setIsScanning(false);
  };

  const toggleScanner = () => {
    setIsScanning(!isScanning);
  };

  // Auto-select the appropriate group if user type is set
  useEffect(() => {
    if (userDetails && !selectedGroup) {
      // Check for student_secretary role specifically
      const groupId = userDetails?.role_name === "Student Secretary" ? 2 : 1;
      const groupToSelect = groups.find((g) => g.id === groupId);
      if (groupToSelect) {
        setSelectedGroup(groupToSelect);
      }
    }
  }, [userDetails, selectedGroup]);

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <div className={styles.whatsappIcon}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516" />
              </svg>
            </div>
            <span className={styles.logoText}>WhatsApp</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.main}>
        {!selectedGroup ? (
          <div className={styles.groupSelection}>
            <h1 className={styles.selectionTitle}>
              {userDetails
                ? `Join ${
                    userDetails?.role_name === "Student Secretary"
                      ? "Secretary"
                      : "Faculty"
                  } WhatsApp Group`
                : "Select a WhatsApp Group to Join"}
            </h1>
            <div className={styles.groupList}>
              {groups
                .filter((group) => {
                  // If no user details found, show all groups
                  if (!userDetails) return true;

                  // For student_secretary, show only the Secretary group (id: 2)
                  if (userDetails?.role_name === "Student Secretary")
                    return group.id === 2;

                  // For faculty or other types, show only the Faculty advisor group (id: 1)
                  return group.id === 1;
                })
                .map((group) => (
                  <div
                    key={group.id}
                    className={styles.groupItem}
                    onClick={() => handleGroupSelect(group)}
                  >
                    <div className={styles.groupItemContent}>
                      <div className={styles.groupIcon}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.62c0-1.17.68-2.25 1.76-2.73 1.17-.51 2.61-.9 4.24-.9zM12 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
                        </svg>
                      </div>
                      <div className={styles.groupDetails}>
                        <h2 className={styles.groupItemName}>{group.name}</h2>
                        <p className={styles.groupItemType}>WhatsApp group</p>
                      </div>
                      <div className={styles.groupArrow}>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 18l6-6-6-6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ) : (
          <div className={styles.groupJoinContainer}>
            <div className={styles.groupCard}>
              <div className={styles.groupAvatar}>
                <div className={styles.avatarCircle}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.62c0-1.17.68-2.25 1.76-2.73 1.17-.51 2.61-.9 4.24-.9zM12 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
                  </svg>
                </div>
              </div>
              <h1 className={styles.groupName}>{selectedGroup.name}</h1>
              <p className={styles.groupType}>WhatsApp group</p>

              <div className={styles.qrContainer}>
                <div
                  className={`${styles.qrCode} ${
                    isScanning ? styles.scanning : ""
                  }`}
                >
                  <img
                    src={selectedGroup.qrCode || "/placeholder.svg"}
                    alt={`QR code for ${selectedGroup.name}`}
                    className={styles.qrImage}
                  />
                  <div className={styles.scannerOverlay}>
                    <div className={styles.scannerLine}></div>
                    <div className={styles.corners}>
                      <div
                        className={`${styles.corner} ${styles.topLeft}`}
                      ></div>
                      <div
                        className={`${styles.corner} ${styles.topRight}`}
                      ></div>
                      <div
                        className={`${styles.corner} ${styles.bottomLeft}`}
                      ></div>
                      <div
                        className={`${styles.corner} ${styles.bottomRight}`}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <p className={styles.scanInstructions}>
                Scan or upload this QR code using the WhatsApp camera to join
                this group
              </p>

              <div className={styles.actionButtons}>
                <button className={styles.scanButton} onClick={toggleScanner}>
                  {isScanning ? "Stop Scanner" : "Start Scanner"}
                </button>
                <button className={styles.joinButton}>Open WhatsApp</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Animation Elements */}
      <div className={styles.floatingElements}>
        <div className={styles.bubble}></div>
        <div className={styles.bubble}></div>
        <div className={styles.bubble}></div>
      </div>
    </div>
  );
}
