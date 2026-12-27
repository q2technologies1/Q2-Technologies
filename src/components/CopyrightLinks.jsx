export default function CopyrightLinks() {
  return (
    <>
      <div className={"copyright-text"}>
        {`© ${new Date().getFullYear()} Q2 Technologies. All rights reserved.`}
      </div>
      <nav className={"legal-policy-links"} aria-label={"Legal"}>
        <a href={"/terms-and-conditions"}>Terms and Conditions</a>
        <a href={"/privacy-policy"}>Privacy Policy</a>
      </nav>
    </>
  );
}
