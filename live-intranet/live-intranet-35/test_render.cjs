var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// test_render.jsx
var import_react2 = __toESM(require("react"), 1);
var import_server = require("react-dom/server");

// src/coord/components/ApprovalDataEntryModal.jsx
var import_react = __toESM(require("react"), 1);

// src/coord/components/ApprovalModals.module.css
var ApprovalModals_default = {
  modalOverlay: "ApprovalModals_modalOverlay",
  modalContent: "ApprovalModals_modalContent",
  formGrid: "ApprovalModals_formGrid",
  formGroup: "ApprovalModals_formGroup",
  modalActions: "ApprovalModals_modalActions",
  navBtn: "ApprovalModals_navBtn",
  approvalModalOverlay: "ApprovalModals_approvalModalOverlay",
  approvalModalContent: "ApprovalModals_approvalModalContent",
  approvalControls: "ApprovalModals_approvalControls",
  pdfContainer: "ApprovalModals_pdfContainer",
  a4Document: "ApprovalModals_a4Document",
  docHeaderLogos: "ApprovalModals_docHeaderLogos",
  docLogo: "ApprovalModals_docLogo",
  docTitle: "ApprovalModals_docTitle",
  formRow: "ApprovalModals_formRow",
  formLabel: "ApprovalModals_formLabel",
  pdfValue: "ApprovalModals_pdfValue",
  checkboxItem: "ApprovalModals_checkboxItem",
  sectionDivider: "ApprovalModals_sectionDivider",
  grid2Col: "ApprovalModals_grid2Col",
  budgetTable: "ApprovalModals_budgetTable",
  signaturesRow: "ApprovalModals_signaturesRow",
  signatureBlock: "ApprovalModals_signatureBlock",
  signatureLine: "ApprovalModals_signatureLine"
};

// src/coord/components/ApprovalDataEntryModal.jsx
var ApprovalDataEntryModal = ({ event, clubRecord, role, onClose, onPreviewPdf }) => {
  const [formData, setFormData] = (0, import_react.useState)({});
  (0, import_react.useEffect)(() => {
    if (event) {
      const venueStr = String(event["Proposed Venue"] || "").toLowerCase();
      const isOnline = venueStr.includes("online") || venueStr.includes("virtual") || venueStr.includes("zoom") || venueStr.includes("webex") || venueStr.includes("meet");
      const sponsorStr = String(event["Industry Association / Sponsorship"] || "");
      const isSponsorTBD = sponsorStr.toLowerCase().includes("tbd") || sponsorStr.toLowerCase().includes("none");
      const defaultEntityType = role === "Department" ? "Departmental Society" : "Club";
      const initialData = {
        entryReceivedDate: "",
        entryRegNum: clubRecord?.["Registration Code"] || "",
        entryActivityId: "",
        entryEntityType: defaultEntityType,
        entryEntityName: event["Club Name"] || clubRecord?.["Registration Name"] || event["Club name"] || "",
        entryEventName: event["Event Name"] || "",
        entryEventType: (() => {
          const typeStr = String(event["Event/activity Type"] || "").toLowerCase();
          if (typeStr.includes("regular")) return "Regular";
          if (typeStr.includes("core") || typeStr.includes("star")) return "Core";
          if (typeStr.includes("flagship")) return "Flagship";
          return "";
        })(),
        entryEventCategory: event["Type of Activity"] || "",
        entryOrganizedBy: clubRecord?.["Cluster / Department"] || event["Department Name"] || event["Club name"] || "",
        entryVenue: event["Proposed Venue"] || "",
        entryDateTime: event["Proposed Date"] || "",
        entryTechSkill: "",
        entryOtherSkill: "",
        entrySdg: "",
        entryUgc: "",
        entryEventMode: isOnline ? "Online" : venueStr ? "Offline" : "",
        entryOutcome: event["Excepted Outcome"] || "",
        entryParticipantsCount: parseInt(event["Internal"] || "0") + parseInt(event["External"] || "0") || "",
        entryDescription: event["Descrptions"] || "",
        entryCoordName: clubRecord?.["Faculty Champion"] || "",
        entryCoordEid: clubRecord?.["Employee ID"] || "",
        entryCoordEmail: clubRecord?.["Email ID"] || "",
        entryCoordDesignation: clubRecord ? "Faculty Champion" : "",
        entryCoordContact: clubRecord?.["Contact Number"] || "",
        entryPartInternal: parseInt(event["Internal"] || "0") > 0,
        entryPartNational: false,
        entryPartInterdept: false,
        entryFundCentral: String(event["Proposed Budget"] || "").toLowerCase().includes("central"),
        entryFundDept: String(event["Proposed Budget"] || "").toLowerCase().includes("dept"),
        entryGuestName: event["Proposed Collaboration Partner"] || "",
        entryGuestAffil: "",
        entryGuestSubject: "",
        entrySection: "",
        entryBudgApproved: clubRecord?.approved_budget != null && clubRecord?.approved_budget !== "" ? String(clubRecord.approved_budget) : "",
        entryBudgUsed: clubRecord?.spent_budget !== null && clubRecord?.spent_budget !== void 0 ? String(clubRecord.spent_budget) : "0",
        entryBudgBalance: clubRecord?.approved_budget ? String(parseFloat(clubRecord.approved_budget) - parseFloat(clubRecord.spent_budget || 0)) : "",
        entryBudgSponsor: isSponsorTBD ? "" : sponsorStr,
        entryBudgRequired: event["Mention Proposed Budget [ in Numbers]"] || "",
        entryDocDetails: false,
        entryDocGuest: false,
        entryDocBudget: false
      };
      setFormData(initialData);
    }
  }, [event, clubRecord]);
  if (!event) return null;
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: type === "checkbox" ? checked : value
      };
      if (name === "entryBudgApproved") {
        const approved = parseFloat(value) || 0;
        const spent = parseFloat(updated.entryBudgUsed) || 0;
        updated.entryBudgBalance = String(approved - spent);
      }
      return updated;
    });
  };
  const handlePreviewClick = async () => {
    const optionalFields = [
      "entryGuestName",
      "entryGuestAffil",
      "entryGuestSubject",
      "entrySection",
      "entryActivityId",
      "entryReceivedDate",
      "entryBudgSponsor"
    ];
    for (const [key, value] of Object.entries(formData)) {
      if (typeof value === "string" && !optionalFields.includes(key)) {
        if (!value || value.trim() === "") {
          const readableKey = key.replace("entry", "").replace(/([A-Z])/g, " $1").trim();
          alert(`Please fill all compulsory fields before proceeding. Missing: ${readableKey}`);
          return;
        }
      }
    }
    try {
      await fetch("http://localhost:5005/api/clubs/update-budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registration_code: clubRecord["Registration Code"],
          approved_budget: formData.entryBudgApproved,
          required_budget: formData.entryBudgRequired
        })
      });
    } catch (error) {
      console.error("Failed to update budget:", error);
    }
    try {
      await fetch("http://localhost:5005/api/approval-forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
    } catch (error) {
      console.error("Failed to submit form responses:", error);
    }
    onPreviewPdf(formData);
  };
  return /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.modalOverlay }, /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.modalContent }, /* @__PURE__ */ import_react.default.createElement("h2", null, "Verify & Fill ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#ffaa00" } }, "Approval Form")), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGrid }, /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Received Date"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryReceivedDate", value: formData.entryReceivedDate || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Registration Entity Number ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryRegNum", value: formData.entryRegNum || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Activity ID"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryActivityId", value: formData.entryActivityId || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Entity Type ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("select", { name: "entryEntityType", value: formData.entryEntityType || "", onChange: handleChange }, /* @__PURE__ */ import_react.default.createElement("option", null, "Club"), /* @__PURE__ */ import_react.default.createElement("option", null, "Community"), /* @__PURE__ */ import_react.default.createElement("option", null, "Departmental Society"), /* @__PURE__ */ import_react.default.createElement("option", null, "Professional Society"))), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Entity Name (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryEntityName", value: formData.entryEntityName || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Event Name (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryEventName", value: formData.entryEventName || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Event Type ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("select", { name: "entryEventType", value: formData.entryEventType || "", onChange: handleChange }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- Select --"), /* @__PURE__ */ import_react.default.createElement("option", null, "Regular"), /* @__PURE__ */ import_react.default.createElement("option", null, "Core"), /* @__PURE__ */ import_react.default.createElement("option", null, "Flagship"))), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Event Category (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryEventCategory", value: formData.entryEventCategory || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Event Organized By ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryOrganizedBy", value: formData.entryOrganizedBy || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Venue (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryVenue", value: formData.entryVenue || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Date & Time (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryDateTime", value: formData.entryDateTime || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Tech Skill ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryTechSkill", value: formData.entryTechSkill || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Other Skill ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryOtherSkill", value: formData.entryOtherSkill || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "SDG ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entrySdg", value: formData.entrySdg || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "UGC Aligned Primary Graduate Attribute ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("select", { name: "entryUgc", value: formData.entryUgc || "", onChange: handleChange }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- Select --"), /* @__PURE__ */ import_react.default.createElement("option", { value: "1. Digital and Technological Skills" }, "1. Digital and Technological Skills"), /* @__PURE__ */ import_react.default.createElement("option", { value: "2. Complex Problem-Solving" }, "2. Complex Problem-Solving"), /* @__PURE__ */ import_react.default.createElement("option", { value: "3. Disciplinary Knowledge" }, "3. Disciplinary Knowledge"), /* @__PURE__ */ import_react.default.createElement("option", { value: "4. Communication Skills" }, "4. Communication Skills"), /* @__PURE__ */ import_react.default.createElement("option", { value: "5. Critical Thinking" }, "5. Critical Thinking"), /* @__PURE__ */ import_react.default.createElement("option", { value: "6. Environmental Awareness and Action" }, "6. Environmental Awareness and Action"), /* @__PURE__ */ import_react.default.createElement("option", { value: "7. Analytical Reasoning/Thinking" }, "7. Analytical Reasoning/Thinking"), /* @__PURE__ */ import_react.default.createElement("option", { value: "8. Multicultural Competence and Inclusive Spirit" }, "8. Multicultural Competence and Inclusive Spirit"), /* @__PURE__ */ import_react.default.createElement("option", { value: "9. Research-Related Skills" }, "9. Research-Related Skills"), /* @__PURE__ */ import_react.default.createElement("option", { value: "10. Coordinating/Collaborating with Others" }, "10. Coordinating/Collaborating with Others"), /* @__PURE__ */ import_react.default.createElement("option", { value: "11. Leadership Readiness/Qualities" }, "11. Leadership Readiness/Qualities"), /* @__PURE__ */ import_react.default.createElement("option", { value: "12. Creativity" }, "12. Creativity"), /* @__PURE__ */ import_react.default.createElement("option", { value: "13. Empathy" }, "13. Empathy"), /* @__PURE__ */ import_react.default.createElement("option", { value: "14. Community Engagement and Service" }, "14. Community Engagement and Service"), /* @__PURE__ */ import_react.default.createElement("option", { value: "15. Autonomy, Responsibility, and Accountability" }, "15. Autonomy, Responsibility, and Accountability"), /* @__PURE__ */ import_react.default.createElement("option", { value: "16. Value Inculcation" }, "16. Value Inculcation"), /* @__PURE__ */ import_react.default.createElement("option", { value: "17. Learning How to Learn Skills (Lifelong Learning)" }, "17. Learning How to Learn Skills (Lifelong Learning)"))), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Event Mode ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("select", { name: "entryEventMode", value: formData.entryEventMode || "", onChange: handleChange }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- Select --"), /* @__PURE__ */ import_react.default.createElement("option", null, "Online"), /* @__PURE__ */ import_react.default.createElement("option", null, "Offline"), /* @__PURE__ */ import_react.default.createElement("option", null, "Hybrid"))), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Outcome of Activity (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryOutcome", value: formData.entryOutcome || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Expected Participants Count (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryParticipantsCount", value: formData.entryParticipantsCount || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup, style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "Brief Description (Auto-filled) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("textarea", { rows: "4", name: "entryDescription", value: formData.entryDescription || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("h3", { style: { gridColumn: "1 / -1", marginTop: "20px", borderBottom: "1px solid #ccc" } }, "Coordinator Details"), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Coordinator / Advisor Name ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryCoordName", value: formData.entryCoordName || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "EID ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryCoordEid", value: formData.entryCoordEid || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Email ID ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryCoordEmail", value: formData.entryCoordEmail || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Designation ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryCoordDesignation", value: formData.entryCoordDesignation || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Contact Number ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryCoordContact", value: formData.entryCoordContact || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Participants Type"), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: "10px", paddingTop: "5px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryPartInternal", checked: formData.entryPartInternal || false, onChange: handleChange }), " Internal"), /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryPartNational", checked: formData.entryPartNational || false, onChange: handleChange }), " National"), /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryPartInterdept", checked: formData.entryPartInterdept || false, onChange: handleChange }), " Interdept"))), /* @__PURE__ */ import_react.default.createElement("h3", { style: { gridColumn: "1 / -1", marginTop: "20px", borderBottom: "1px solid #ccc" } }, "Funding & Guest Details"), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Source of Fund"), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: "10px", paddingTop: "5px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryFundCentral", checked: formData.entryFundCentral || false, onChange: handleChange }), " Central"), /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryFundDept", checked: formData.entryFundDept || false, onChange: handleChange }), " Dept"))), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Guest Name"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryGuestName", value: formData.entryGuestName || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Guest Affiliation / Designation"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryGuestAffil", value: formData.entryGuestAffil || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Guest Subject"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryGuestSubject", value: formData.entryGuestSubject || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup, style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "Section [Applicable only when the whole class is participating]"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entrySection", value: formData.entrySection || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("h3", { style: { gridColumn: "1 / -1", marginTop: "20px", borderBottom: "1px solid #ccc" } }, "Budget Details"), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Approved Departmental Budget for Current AY [26\u201327 (for Activities/Events)] ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      name: "entryBudgApproved",
      value: formData.entryBudgApproved || "",
      onChange: handleChange,
      readOnly: clubRecord?.approved_budget != null && clubRecord?.approved_budget !== "",
      style: clubRecord?.approved_budget != null && clubRecord?.approved_budget !== "" ? { backgroundColor: "#f5f5f5", color: "#666" } : {}
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Budget Used/Spent Till Date [AY 2026-2027] ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      name: "entryBudgUsed",
      value: formData.entryBudgUsed || "",
      readOnly: true,
      style: { backgroundColor: "#f5f5f5", color: "#666" }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Balance Budget Available ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      name: "entryBudgBalance",
      value: formData.entryBudgBalance || "",
      readOnly: true,
      style: { backgroundColor: "#f5f5f5", color: "#666" }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Sponsorship Amount (If Any) ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryBudgSponsor", value: formData.entryBudgSponsor || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup }, /* @__PURE__ */ import_react.default.createElement("label", null, "Budget Required for the Activity/Event ", /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "red" } }, "*")), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", name: "entryBudgRequired", value: formData.entryBudgRequired || "", onChange: handleChange })), /* @__PURE__ */ import_react.default.createElement("h3", { style: { gridColumn: "1 / -1", marginTop: "20px", borderBottom: "1px solid #ccc" } }, "Required Documents"), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.formGroup, style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: "15px", flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryDocDetails", checked: formData.entryDocDetails || false, onChange: handleChange }), " M2M"), /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryDocGuest", checked: formData.entryDocGuest || false, onChange: handleChange }), " Guest List & Profile"), /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "entryDocBudget", checked: formData.entryDocBudget || false, onChange: handleChange }), " Budget Summary")))), /* @__PURE__ */ import_react.default.createElement("div", { className: ApprovalModals_default.modalActions }, /* @__PURE__ */ import_react.default.createElement("button", { className: ApprovalModals_default.navBtn, onClick: onClose, style: { borderColor: "#888", color: "#555" } }, "Cancel"), /* @__PURE__ */ import_react.default.createElement("button", { className: ApprovalModals_default.navBtn, onClick: handlePreviewClick, style: { borderColor: "#ffaa00", background: "#ffaa00", color: "#121212" } }, "Preview & Generate PDF"))));
};
var ApprovalDataEntryModal_default = ApprovalDataEntryModal;

// test_render.jsx
var mockEvent = {
  "Club Name": "BIO-TECHNOLOGY",
  "Event Name": "Test Event",
  "Event/activity Type": "Regular",
  "Proposed Venue": "Room 101",
  "Proposed Date": "2026-06-15",
  "Internal": "50",
  "External": "0"
};
var mockClubRecord = {
  "Registration Code": "CU2026/DEPT/101",
  "Registration Name": "BIO-TECHNOLOGY",
  "Club Name": "BIO-TECHNOLOGY",
  "Faculty Champion": "",
  "Employee ID": "",
  "Contact Number": "",
  "Email ID": "",
  "Cluster / Department": "BIO-TECHNOLOGY",
  "approved_budget": null,
  "spent_budget": 0
};
try {
  const html = (0, import_server.renderToString)(
    /* @__PURE__ */ import_react2.default.createElement(
      ApprovalDataEntryModal_default,
      {
        event: mockEvent,
        clubRecord: mockClubRecord,
        role: "Department",
        onClose: () => {
        },
        onPreviewPdf: () => {
        }
      }
    )
  );
  const isReadOnly = html.includes('name="entryBudgApproved" value="" readonly');
  console.log("Is entryBudgApproved readonly?", isReadOnly);
  console.log("HTML contains readOnly attr for entryBudgApproved?", html.includes('name="entryBudgApproved" value="" readOnly'));
  const match = html.match(/<input type="text" name="entryBudgApproved"[^>]*>/);
  console.log("Input HTML:", match ? match[0] : "Not found");
} catch (e) {
  console.error("RENDER ERROR:", e);
}
