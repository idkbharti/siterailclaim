export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.railclaim.app";
export const SUPPORT_EMAIL = "mdevkrb@gmail.com";
export const REVIEWED_ISO = "2026-12-11";
export const REVIEWED_LABEL = "11 December 2026";
export const DEVELOPER = "DEEPAK KUMAR";

export const DISCLAIMER =
  "This is an estimate for paperwork preparation, not official railway approval or payment calculation. Rates and eligibility may change. Confirm with your railway office before submission.";

export const INDEPENDENT =
  "Independent app for railway staff. Not affiliated with Indian Railways, IRCTC or any government entity.";

export const TA_PDF =
  "https://rb.indianrailways.gov.in/uploads/directorate/finance/downloads/FE-I/RBE_84_2017.pdf";
export const NDA_PDF =
  "https://rb.indianrailways.gov.in/uploads/directorate/establishment/E%28P%26A%29/2018/RBE_36_2018.pdf";
export const TA_REVISION_PDF =
  "https://er.indianrailways.gov.in/er-view/HQ/Head%20Quarter/1739433181183-SC_04_2025.pdf";
export const PAY_MATRIX_PDF =
  "https://cdnbbsr.s3waas.gov.in/s3kv0440bde5d8abea38b16869cee3f89c/uploads/2025/01/2025021056.pdf";
export const DA_ORDER_NOTE = "RBE No. 31/2025";

export type NavItem = { label: string; to: string; hash?: string };

export const NAV = [
  { label: "Features", to: "/", hash: "capabilities" },
  { label: "Calculators", to: "/", hash: "calculators" },
  { label: "Sources", to: "/sources" },
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
] as const;

export const SITEMAP = [
  { path: "/", priority: "1.0" },
  { path: "/railway-ta-calculator", priority: "0.9" },
  { path: "/railway-nda-calculator", priority: "0.9" },
  { path: "/railway-ta-rules", priority: "0.8" },
  { path: "/railway-nda-rules", priority: "0.8" },
  { path: "/sn30-pdf-guide", priority: "0.8" },
  { path: "/eft-cover-summary", priority: "0.8" },
  { path: "/pay-matrix", priority: "0.7" },
  { path: "/leave-encashment", priority: "0.7" },
  { path: "/sources", priority: "0.6" },
  { path: "/privacy", priority: "0.4" },
  { path: "/terms", priority: "0.4" },
  { path: "/account-deletion", priority: "0.3" },
] as const;

export const SHOTS = [
  {
    src: "/screenshots/01.jpg",
    alt: "RailClaim monthly report for October 2026 showing an estimated TA of 2000 rupees, with one 100 percent trip, one 70 percent trip and one 30 percent trip.",
    caption: "Monthly TA report",
  },
  {
    src: "/screenshots/02.jpg",
    alt: "RailClaim travel allowance screen listing a SUR to BJP to SUR journey with a total TA of 2000 rupees.",
    caption: "Journey log",
  },
  {
    src: "/screenshots/07.jpg",
    alt: "RailClaim journey form with departure time, train number, optional distance and station fields that are filled in by hand.",
    caption: "Trip details you enter",
  },
  {
    src: "/screenshots/04.jpg",
    alt: "RailClaim night duty screen with two shifts from 22:00 to 06:00, each showing 8 hours.",
    caption: "Night duty hours",
  },
  {
    src: "/screenshots/05.jpg",
    alt: "RailClaim EFT summary for September showing a grand total of 24150 rupees across 42 cases, with Cover, Summary, Return and MR tabs.",
    caption: "EFT cover summary",
  },
  {
    src: "/screenshots/03.jpg",
    alt: "RailClaim preview of a travelling allowance journal PDF, with a download button and a reminder to check entries with the railway office.",
    caption: "TA PDF preview",
  },
] as const;
