import React, { useMemo } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import styles from "./SOPPages.module.css";

const PHASE_TITLES = {
  1: "Activity Proposal",
  2: "Venue Booking",
  3: "Creatives & Branding",
  4: "Media Coverage",
  5: "Hospitality",
  6: "Transport",
  7: "Standees & Frames",
  8: "Venue Readiness",
  9: "Purchase Process",
  10: "Hostel & Mess",
  11: "Post Activity Report Submission",
};

const PHASE_CONTENT = {
  1: {
    objective: "The Activity Proposal is the foundation of every event. It is the first and most critical approval step.",
    scope: [
      "Department-funded events",
      "OAA-funded events",
      "Student club events",
      "Flagship events",
      "Workshops, seminars, competitions, conferences",
    ],
    process: [
      {
        title: "Formal Proposal Approval Required",
        points: [
          "No event may proceed without formal proposal approval",
          "No event may proceed without budget approval",
        ],
      },
      {
        title: "Department Route (Department Budget)",
        points: [
          "Student Secretary",
          "Faculty Advisor",
          "Head of Department (HoD)",
          "Associate Director / Director",
          "Executive Director",
          "Assistant Dean / Associate Dean / Dean",
          "Pro Vice Chancellor – Academic Affairs",
          "Pro Vice Chancellor",
          "Organizers must coordinate with the Departmental Event Coordinator for documentation and compliance",
        ],
      },
      {
        title: "Central Route (OAA Budget)",
        points: [
          "Student Secretary",
          "Faculty Advisor",
          "Assistant Dean / Associate Dean / Dean",
          "Pro Vice Chancellor – Academic Affairs",
          "Pro Vice Chancellor",
        ],
      },
      {
        title: "Important Notes",
        points: [
          "Only the officially prescribed Activity Proposal format will be processed",
          "Queries: <a href='mailto:cocurr.clubs@cumail.in' style='color: blue;'>cocurr.clubs@cumail.in</a>",
        ],
      },
    ],
    documents: ["Activity Proposal (Approved Format)", "Budget Sheet", "Vendor Quotations (if applicable)"],
    compliance: [
      "No venue booking before approval",
      "No vendor commitment before approval",
      "No promotion before approval",
      "Any deviation requires written authorization",
    ],
    mistakes: [
      "Missing budget sheet",
      "Incorrect routing of approval",
      "Incomplete proposal details",
      "Vendor discussions before approval",
    ],
  },
  2: {
    objective: "Venue booking is permitted only after formal event and budget approval. Venues are allocated provisionally and may be changed in case of priority requirements.",
    scope: [
      "Seminar Halls",
      "Auditoriums",
      "Conference Halls",
      "Open Areas",
      "Classrooms & Laboratories",
      "C3 Main Ground",
    ],
    process: [
      {
        title: "Seminar Halls / Auditoriums / Conference Halls",
        points: [
          "Mail to: <a href='mailto:pa.harkinderkaur@cumail.in' style='color: blue;'>pa.harkinderkaur@cumail.in</a>",
          "Mandatory CC: <a href='mailto:SENIORDIRECTOR.ADMIN@cumail.in' style='color: blue;'>SENIORDIRECTOR.ADMIN@cumail.in</a>",
          "Recommended CC: <a href='mailto:soundincharge@cumail.in' style='color: blue;'>soundincharge@cumail.in</a>, <a href='mailto:head.electrical@cumail.in' style='color: blue;'>head.electrical@cumail.in</a>, <a href='mailto:cso@cumail.in' style='color: blue;'>cso@cumail.in</a>",
          "If IT required: <a href='mailto:ITSUPPORT@cumail.in' style='color: blue;'>ITSUPPORT@cumail.in</a>",
          "Auditoriums require specific format (Annexure)",
        ],
      },
      {
        title: "Open Areas",
        points: [
          "Mail Block Head / Principal",
          "Mandatory CC: <a href='mailto:pa.harkinderkaur@cumail.in' style='color: blue;'>pa.harkinderkaur@cumail.in</a>, <a href='mailto:SENIORDIRECTOR.ADMIN@cumail.in' style='color: blue;'>SENIORDIRECTOR.ADMIN@cumail.in</a>, <a href='mailto:cso@cumail.in' style='color: blue;'>cso@cumail.in</a>",
          "If sound/electrical: <a href='mailto:soundincharge@cumail.in' style='color: blue;'>soundincharge@cumail.in</a>, <a href='mailto:head.electrical@cumail.in' style='color: blue;'>head.electrical@cumail.in</a>",
          "IT support: <a href='mailto:itservices@cumail.in' style='color: blue;'>itservices@cumail.in</a>, <a href='mailto:ITSUPPORT@cumail.in' style='color: blue;'>ITSUPPORT@cumail.in</a>",
        ],
      },
      {
        title: "Classrooms & Labs",
        points: [
          "Approval from Head/Principal mandatory",
          "Class monitoring authority must be informed if schedule is altered",
        ],
      },
      {
        title: "C3 Main Ground",
        points: [
          "Mail: <a href='mailto:SENIORDIRECTOR.ADMIN@cumail.in' style='color: blue;'>SENIORDIRECTOR.ADMIN@cumail.in</a>",
          "CC: <a href='mailto:pa.harkinderkaur@cumail.in' style='color: blue;'>pa.harkinderkaur@cumail.in</a>, <a href='mailto:dydirector.sports@cumail.in' style='color: blue;'>dydirector.sports@cumail.in</a>",
        ],
      },
    ],
    compliance: [
      "Venue allocation is provisional",
      "Priority events may override booking",
      "Security coordination required for large events",
    ],
    mistakes: [
      "Booking before approval",
      "Incomplete technical requirement mention",
      "Public announcement before confirmation",
    ],
  },
  3: {
    objective: "All creatives must follow CU branding guidelines.",
    scope: [
      "Posters",
      "Flexes",
      "Banners",
      "Standees",
      "Social media creatives",
      "Trophy designs",
    ],
    process: [
      {
        title: "Approved Channels",
        points: [
          "Branding & Communication Department: <a href='mailto:harminder.oshan@cumail.in' style='color: blue;'>harminder.oshan@cumail.in</a>, Office: Block A1, Level 5",
          "Central Event Management Division (CEMD): <a href='mailto:cemd@cumail.in' style='color: blue;'>cemd@cumail.in</a>, Office: Block B3",
          "Office of Academic Affairs (OAA): <a href='mailto:vikas.e18225@cumail.in' style='color: blue;'>vikas.e18225@cumail.in</a>, Office: Block B1, Room 315",
          "Self-Design (Strict compliance required)",
        ],
      },
      {
        title: "Printing Guidelines",
        points: [
          "Software: Corel Draw",
          "Format: .CDR",
          "Color Mode: CMYK",
          "Printing creatives must be approved before printing",
        ],
      },
      {
        title: "Trophy & Medal Design",
        points: [
          "Sticker dimensions must be obtained from Purchase Department",
          "Only faculty may visit Purchase Department (Block A1, Level 1)",
        ],
      },
      {
        title: "Academics@CU Posting (Mandatory)",
        points: [
          "Mail: <a href='mailto:sanjeev.e18223@cumail.in' style='color: blue;'>sanjeev.e18223@cumail.in</a>",
          "Office: Block B1, Room 315",
          "Creatives must be raised at least 2 weeks before event",
        ],
      },
    ],
    compliance: [
      "Logo must follow official standards",
      "No unofficial color schemes",
      "No sponsor branding without approval",
    ],
    mistakes: ["Incorrect file format", "Wrong logo usage", "Last-minute design submission"],
  },
  4: {
    objective: "Coverage is subject to availability.",
    scope: ["Video coverage", "Photography coverage"],
    process: [
      {
        title: "Video Coverage – Manthan: The Media Studios",
        points: [
          "Mail: <a href='mailto:hod.mediastudios@cumail.in' style='color: blue;'>hod.mediastudios@cumail.in</a>",
          "CC: <a href='mailto:director.mediastudios@cumail.in' style='color: blue;'>director.mediastudios@cumail.in</a>",
          "Attachments: Event approval, M2M document",
          "Office: Block A1, Level 5",
        ],
      },
      {
        title: "Photography – University Media Centre (UMC)",
        points: [
          "Mail: <a href='mailto:Prabhdeep.singh@cumail.in' style='color: blue;'>Prabhdeep.singh@cumail.in</a>",
          "Attachments: Event approval, M2M",
        ],
      },
    ],
    compliance: ["Coverage not guaranteed", "Request must be timely", "Event details must match approval"],
    mistakes: ["Late request submission", "Missing attachments", "Assuming automatic coverage"],
  },
  5: {
    objective: "Hospitality services require proper approval and coordination.",
    scope: ["Guest lunch", "High tea", "Guest house booking"],
    process: [
      {
        title: "Guest Lunch – Pepper",
        points: [
          "Mail: <a href='mailto:hospitality.travel@cumail.in' style='color: blue;'>hospitality.travel@cumail.in</a>",
          "Attach approval",
          "Faculty SPOC mandatory",
          "Students not allowed",
        ],
      },
      {
        title: "High Tea",
        points: [
          "Mail: <a href='mailto:hospitality.travel@cumail.in' style='color: blue;'>hospitality.travel@cumail.in</a>",
          "Venue peon collects",
          "Return cutlery",
        ],
      },
      {
        title: "Guest House",
        points: [
          "Mail: <a href='mailto:pa.harkinderkaur@cumail.in' style='color: blue;'>pa.harkinderkaur@cumail.in</a>",
          "CC: <a href='mailto:SENIORDIRECTOR.ADMIN@cumail.in' style='color: blue;'>SENIORDIRECTOR.ADMIN@cumail.in</a>",
          "Attach: ID proofs, Dates, Contact details",
        ],
      },
    ],
    compliance: [
      "Students not allowed for official hospitality",
      "Cost must be approved",
      "Cutlery return responsibility",
    ],
    mistakes: ["Informal arrangements", "Budget omission", "Last-minute coordination"],
  },
  6: {
    objective: "Transport arrangements require proper documentation and approval.",
    scope: ["Train booking", "Flight booking", "Cab arrangements"],
    process: [
      {
        title: "Train/Flight",
        points: [
          "Fill Travel Desk Form",
          "Mail: <a href='mailto:Traveldesk@cumail.in' style='color: blue;'>Traveldesk@cumail.in</a>",
          "CC: <a href='mailto:SENIORDIRECTOR.ADMIN@cumail.in' style='color: blue;'>SENIORDIRECTOR.ADMIN@cumail.in</a>",
          "Attach ID proof & contacts",
        ],
      },
      {
        title: "Cab",
        points: [
          "Mail: <a href='mailto:transport@cumail.in' style='color: blue;'>transport@cumail.in</a>",
          "Attach: Transport Form, Approval",
          "Driver details shared via WhatsApp/SMS",
        ],
      },
    ],
    compliance: [
      "ID proof mandatory",
      "No personal booking reimbursement without approval",
    ],
    mistakes: ["Missing ID documents", "Incorrect time coordination"],
  },
  7: {
    objective: "Physical or digital display infrastructure arrangements.",
    scope: ["Regular frames", "Custom frames", "Digital standees"],
    process: [
      {
        title: "Regular Frames",
        points: ["Contact block admin supervisor"],
      },
      {
        title: "Custom Frames",
        points: [
          "Contact CEMD or Mandeep Sir",
          "Office: Block B2, Level 2",
          "Projects Dept: <a href='mailto:ed.projects@cumail.in' style='color: blue;'>ed.projects@cumail.in</a>",
        ],
      },
      {
        title: "Digital Standees",
        points: [
          "Mail: <a href='mailto:cemd@cumail.in' style='color: blue;'>cemd@cumail.in</a>",
          "CC: <a href='mailto:emd.technical@cumail.in' style='color: blue;'>emd.technical@cumail.in</a>",
        ],
      },
    ],
    compliance: ["Dimensions must be specified", "Approval document required"],
    mistakes: ["Incorrect dimension submission", "Last-minute frame request"],
  },
  8: {
    objective: "Ensure complete operational preparedness before event commencement.",
    scope: [
      "Technical setup",
      "Sound testing",
      "Security coordination",
      "Bedding arrangements (if overnight)",
    ],
    process: [
      {
        title: "For large open-area technical events, involve CEMD",
        points: [
          "Dedicated SPOC",
          "Venue readiness",
          "Admin & technical coordination",
        ],
      },
      {
        title: "Security",
        points: [
          "Mail: <a href='mailto:cso@cumail.in' style='color: blue;'>cso@cumail.in</a>",
          "Overnight events require guards (male & female preferred)",
        ],
      },
      {
        title: "Flagship Events",
        points: ["Flagship events should be routed through CEMD"],
      },
      {
        title: "Bedding",
        points: ["Coordinate with Director – Hostels"],
      },
    ],
    compliance: [
      "Overnight events require prior approval",
      "Security guards must be formally deployed",
    ],
    mistakes: ["No technical rehearsal", "Security not informed"],
  },
  9: {
    objective: "All external purchases require formal procurement procedure.",
    scope: ["Trophies", "Medals", "Mementos", "Subscriptions", "Special items"],
    process: [
      {
        title: "Purchase Requisition (PR)",
        points: [
          "All external purchases require PR",
          "Department events → Department generates PR",
          "Central events → OAA submits PR",
        ],
      },
      {
        title: "Purchase Order (PO)",
        points: [
          "Mail: <a href='mailto:purchase@cumail.in' style='color: blue;'>purchase@cumail.in</a>",
          "Attach: PR number, Approval, Item details",
          "Faculty must visit Purchase Dept",
        ],
      },
      {
        title: "Bouquets",
        points: [
          "Mail: <a href='mailto:Abhishek.e16068@cumail.in' style='color: blue;'>Abhishek.e16068@cumail.in</a>",
          "Collect from Main Store (Faculty only)",
        ],
      },
      {
        title: "Item Collection",
        points: [
          "Carry signed & stamped PR copy",
          "Items not released without documentation",
        ],
      },
      {
        title: "Non-standard Items",
        points: [
          "Require formal approval note from:",
          "Pro Vice Chancellor – Academic Affairs",
          "Pro Vice Chancellor",
        ],
      },
    ],
    compliance: [
      "No direct vendor purchase",
      "No item release without documentation",
      "Special items require higher approval",
    ],
    mistakes: ["Missing signed PR", "Informal vendor commitments"],
  },
  10: {
    objective: "Consult DSAA and Hostel Administration for accommodation and mess arrangements.",
    scope: ["External participants", "Non-hostellers", "Paid accommodation", "Mess coordination"],
    process: [
      {
        title: "Accommodation",
        points: [
          "Subject to availability",
          "Paid service",
          "Must be approved before confirmation",
        ],
      },
      {
        title: "Mess",
        points: [
          "Finalize financial mode first:",
          "Sponsorship",
          "Participation fee",
          "Budget inclusion",
          "Mail: <a href='mailto:gm.mess@cumail.in' style='color: blue;'>gm.mess@cumail.in</a>",
          "Options: Plate packing, Hostel mess, D6/Star Building (subject to approval)",
        ],
      },
    ],
    compliance: [
      "Accommodation not confirmed without written approval",
      "Paid service",
      "Subject to availability",
    ],
    mistakes: ["Verbal confirmation to participants", "Financial mode not finalized", "Late coordination"],
  },
  11: {
    objective: "Upon conclusion of the event, a Post Activity Report (PAR) must be prepared and submitted within five (5) working days. Timely submission is mandatory to ensure proper documentation, record maintenance, and administrative closure of the activity.",
    scope: ["All events requiring formal approval"],
    process: [
      {
        title: "Submission Requirements",
        points: [
          "The report must be submitted to: <a href='mailto:cocurr.clubs@cumail.in' style='color: blue;'>cocurr.clubs@cumail.in</a>",
          "Mandatory CC: <a href='mailto:ankita.e9938@cumail.in' style='color: blue;'>ankita.e9938@cumail.in</a> and <a href='mailto:utkarsh.e19457@cumail.in' style='color: blue;'>utkarsh.e19457@cumail.in</a>",
          "Submission timeline: Within 5 days of event completion",
        ],
      },
      {
        title: "Report Content",
        points: [
          "Event outcomes",
          "Participation details",
          "Key highlights",
          "Financial summary (if applicable)",
          "Supporting evidence such as photographs or media coverage references",
        ],
      },
    ],
    compliance: [
      "Timely submission is mandatory",
      "Report must comprehensively document all aspects",
      "Supporting evidence must be included",
    ],
    mistakes: [
      "Late submission beyond 5 days",
      "Incomplete report documentation",
      "Missing supporting evidence",
      "Incorrect email routing",
    ],
  },
};

const DEFAULT_APPROVAL_FLOW = ["Student Secretary", "Faculty Advisor", "HoD", "Dean", "PVC-AA", "PVC"];

const SOPPhase = () => {
  const { phaseNumber } = useParams();
  const phase = Number(phaseNumber);
  const { Breadcrumbs } = useOutletContext();

  const title = useMemo(() => {
    const t = PHASE_TITLES[phase] || `Phase ${phase}`;
    return `Phase ${phase}: ${t}`;
  }, [phase]);

  const content = useMemo(() => {
    return PHASE_CONTENT[phase] || null;
  }, [phase]);

  const description = content?.objective || "";
  const scopeItems = content?.scope || [];
  const processSteps = content?.process || [];
  const documentsRequired = content?.documents || [];
  const complianceNotes = content?.compliance || [];
  const commonErrors = content?.mistakes || [];

  return (
    <div className={styles.pageWrap}>
      <Breadcrumbs title={`Phase ${phase}`} />

      <div className={styles.docHeader}>
        <div className={styles.docTitle}>{title}</div>
        <div className={styles.docSubTitle}>{description}</div>
      </div>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>1. Objective</div>
        <div className={styles.docText}>{description}</div>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>2. Scope</div>
        <ul className={styles.docList}>
          {scopeItems.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>3. Detailed Step-by-Step Process</div>
        <ol className={styles.docSteps}>
          {processSteps.map((step) => (
            <li key={step.title}>
              <span className={styles.docStepsTitle}>{step.title}:</span>
              <ul className={styles.docList}>
                {step.points.map((p) => (
                  <li key={p} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.docDivider} />

      {documentsRequired.length ? (
        <section className={styles.docSection}>
          <div className={styles.docSectionTitle}>4. Documents Required</div>
          <ul className={styles.docList}>
            {documentsRequired.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>
      ) : (
        <section className={styles.docSection}>
          <div className={styles.docSectionTitle}>4. Documents Required</div>
          <div className={styles.docText}>Refer to the applicable official formats and supporting documentation for this phase.</div>
        </section>
      )}

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>5. Approval Flow</div>
        <div className={styles.docText}>Route approvals in the prescribed sequence and record approvals before proceeding.</div>
        <ol className={styles.docList}>
          {DEFAULT_APPROVAL_FLOW.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ol>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>6. Official Email Routing</div>
        <div className={styles.docText}>
          All communications must be formal and routed through the correct hierarchy with complete attachments.
        </div>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>7. Compliance Notes</div>
        <ul className={styles.docList}>
          {complianceNotes.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      <div className={styles.docDivider} />

      <section className={styles.docSection}>
        <div className={styles.docSectionTitle}>8. Common Mistakes</div>
        <ul className={styles.docList}>
          {commonErrors.length ? (
            commonErrors.map((m) => <li key={m}>{m}</li>)
          ) : (
            <li>Incomplete documentation or incorrect routing leading to delays and rejections</li>
          )}
        </ul>
      </section>
    </div>
  );
};

export default SOPPhase;
