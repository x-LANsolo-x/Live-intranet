import React from "react";
import { useOutletContext } from "react-router-dom";
import { MdOutlineFileDownload } from "react-icons/md";
import styles from "./SOPPages.module.css";

const LOGOS_BASE_URL = "/logos";
const PRE_EVENT_BASE_URL = "/pre-eventDocs";
const POST_EVENT_BASE_URL = "/post-eventDocs";

const logos = [
  { name: "University Logo Pack", file: "logos.zip" },
];

const preActivityFormats = [
  { name: "Cocurricular event approval", file: "Cocurricular event approval  - Copy.pdf" },
  { name: "Event Details", file: "Event Details .docx.pdf" },
  { name: "Event Support & Official Communication Guidelines", file: "Event Support & Official Communication Guidelines.docx.pdf" },
  { name: "Format_Undertaking", file: "Format_Undertaking.docx.pdf" },
  { name: "M2M format", file: "M2M format (1).pdf" },
  { name: "Travel Requisition Form", file: "TPT_Requisition form.pdf" },
  { name: "Transport Policy", file: "Transport Policy (1).pdf" },
  { name: "Transport Department – Vehicle Requisition Form", file: "Travel Requisition Form.pdf" },
  { name: "Updated Budget Summary Sheet", file: "Updated Budget Summary Sheet_09-07-2025 (1) (1).docx.pdf" },
];

const postActivityFormats = [
  { name: "Activity_Attendance List_Sample", file: "Activity_Attendance List_Sample.pdf" },
  { name: "Activity_Notice_Sample", file: "Activity_Notice_Sample.pdf" },
  { name: "Feedback form Format", file: "Feedback form Format.pdf" },
  { name: "IIC activity details", file: "IIC activity details.docx" },
  { name: "IIC activity report format", file: "IIC activity report format (1).docx.pdf" },
  { name: "Post Activity Report Format", file: "Post Activity Report Format.pdf" },
];

const SOPTemplates = () => {
  const { Breadcrumbs } = useOutletContext();

  return (
    <div className={styles.pageWrap}>
      <Breadcrumbs title="Templates" />

      <div className={styles.docHeader}>
        <div className={styles.docTitle}>Templates &amp; Formats</div>
        <div className={styles.docSubTitle}>
          Use the official formats provided by the University to ensure completeness and reduce rejections during approvals.
        </div>
      </div>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>Logo</div>
        <ul className={styles.docList}>
          {logos.map((t) => (
            <li key={t.file}>
              <a
                className={styles.institutionBtnLink}
                href={`${LOGOS_BASE_URL}/${encodeURIComponent(t.file)}`}
                download={t.file}
              >
                <MdOutlineFileDownload size={18} /> Download: {t.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>Pre-Activity Formats</div>
        <ul className={styles.docList}>
          {preActivityFormats.map((t) => (
            <li key={t.file}>
              <a
                className={styles.institutionBtnLink}
                href={`${PRE_EVENT_BASE_URL}/${encodeURIComponent(t.file)}`}
                download={t.file}
              >
                <MdOutlineFileDownload size={18} /> Download: {t.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>Post-Activity Formats</div>
        <ul className={styles.docList}>
          {postActivityFormats.map((t) => (
            <li key={t.file}>
              <a
                className={styles.institutionBtnLink}
                href={`${POST_EVENT_BASE_URL}/${encodeURIComponent(t.file)}`}
                download={t.file}
              >
                <MdOutlineFileDownload size={18} /> Download: {t.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default SOPTemplates;
