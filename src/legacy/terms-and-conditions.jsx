import LegalPageLayout, { legalPageScripts } from "../components/LegalPageLayout.jsx";

export const pageTitle = "Q2 Technologies | Terms and Conditions";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [];
export const pageScripts = legalPageScripts;

const sections = [
  {
    title: "Using this website",
    paragraphs: [
      "By using the Q2 Technologies website, you agree to these terms. Please use the site lawfully and do not disrupt its operation, attempt unauthorized access, or use it to distribute harmful or unlawful material.",
    ],
  },
  {
    title: "Our services",
    paragraphs: [
      "Website content is provided for general information. The scope, price, schedule, deliverables, and other terms for any Q2 Technologies project are set out in the separate proposal or written agreement for that project.",
    ],
  },
  {
    title: "Materials you provide",
    paragraphs: [
      "You are responsible for ensuring that you have the right to provide any text, images, data, or other materials you send to us. Any use of those materials in our work will follow the applicable project agreement.",
    ],
  },
  {
    title: "Website content and third-party links",
    paragraphs: [
      "Unless stated otherwise, the Q2 Technologies website and its content are owned by Q2 Technologies or its licensors. Do not copy or reuse them without permission. Links to third-party websites are provided for convenience; Q2 Technologies does not control or endorse their content.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update these terms or website content from time to time. Questions about these terms can be sent to work.q2technologies@gmail.com.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return <LegalPageLayout title={"Terms and Conditions"} sections={sections} />;
}
