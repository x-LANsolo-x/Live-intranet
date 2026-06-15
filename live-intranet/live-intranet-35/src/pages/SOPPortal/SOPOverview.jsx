import React from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { MdArrowForward } from "react-icons/md";
import styles from "./SOPPages.module.css";

const SOPOverview = () => {
  const navigate = useNavigate();
  const { Breadcrumbs } = useOutletContext();

  return (
    <div className={styles.pageWrap}>
      <Breadcrumbs title="Overview" />

      <div className={styles.docHeader}>
        <div className={styles.docTitle}>Standard Operating Procedure (SOP)</div>
        <div className={styles.docSubTitle}>Event Planning, Approval and Execution Framework</div>
        <div className={styles.metaLine}>
          <span className={styles.metaLabel}>Issuing Authority:</span>
          <span className={styles.metaValue}>Office of Academic Affairs</span>
        </div>
        <div className={styles.metaLine}>
          <span className={styles.metaLabel}>Applicable To:</span>
          <span className={styles.metaValue}>All Student Clubs, Departments and Academic Units</span>
        </div>
      </div>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>1. Purpose</div>
        <div className={styles.docText}>
          This portal provides the official procedural framework for planning and executing events at Chandigarh University.
        </div>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>2. Scope</div>
        <div className={styles.docText}>
          Applicable to all student-led and department-led activities conducted under Chandigarh University.
        </div>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>3. Compliance</div>
        <div className={styles.docText}>
          Adherence is mandatory. Any deviation requires prior written approval from the competent authority.
        </div>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>4. Workflow Summary</div>
        <ol className={styles.docList}>
          <li>Activity Proposal</li>
          <li>Venue Booking</li>
          <li>Creatives & Branding</li>
          <li>Media Coverage</li>
          <li>Hospitality</li>
          <li>Transport</li>
          <li>Standees & Frames</li>
          <li>Venue Readiness</li>
          <li>Purchase</li>
          <li>Hostel & Mess</li>
        </ol>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>Quick Links</div>
        <div className={styles.quickLinks}>
          <button className={styles.institutionBtn} onClick={() => navigate("/sop/phase/1")}>
            View Phase 1: Activity Proposal <MdArrowForward size={16} />
          </button>
          <button className={styles.institutionBtn} onClick={() => navigate("/sop/templates")}>
            Templates &amp; Formats <MdArrowForward size={16} />
          </button>
          <button className={styles.institutionBtn} onClick={() => navigate("/sop/download")}>
            Download Complete SOP (PDF) <MdArrowForward size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default SOPOverview;
