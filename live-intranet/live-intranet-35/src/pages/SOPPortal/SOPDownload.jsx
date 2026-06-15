import React from "react";
import { useOutletContext } from "react-router-dom";
import { MdDownload } from "react-icons/md";
import styles from "./SOPPages.module.css";

const SOPDownload = () => {
  const { Breadcrumbs } = useOutletContext();

  return (
    <div className={styles.pageWrap}>
      <Breadcrumbs title="Download" />

      <div className={styles.docHeader}>
        <div className={styles.docTitle}>Download Complete SOP (PDF)</div>
        <div className={styles.docSubTitle}>Use the PDF for offline access and official reference.</div>
      </div>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>SOP Document</div>
        {/* <div className={styles.docText}>
          Place the official PDF at:
          <span className={styles.inlineCode}> public/sop/event-sop.pdf </span>
          and this button will work automatically.
        </div> */}

        <a className={styles.institutionBtnLink} href="/sop/event-sop.pdf" download="event-sop.pdf">
          <MdDownload size={18} /> Download SOP PDF
        </a>
      </section>
    </div>
  );
};

export default SOPDownload;
