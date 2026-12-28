import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { useContactForm } from "../contactForm.js";

export const pageTitle = "Q2 Technologies | Contact";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [
  "css/bootstrap.min.css",
  "css/style.css"
];
export const pageScripts = [
  {
    "src": "js/jquery.js"
  },
  {
    "src": "js/popper.min.js"
  },
  {
    "src": "js/bootstrap.min.js"
  },
  {
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/script.js"
  },
];

export default function PagePageContact() {
  const { handleSubmit, status, isSubmitting, clearStatus } = useContactForm();

  return (
    <>
      {" "}
      <div className={"preloader"}></div>
      {" "}
      <div className={"page-wrapper"}>
  {" "}
  {" "}
  <SiteHeader />
  {" "}
  {" "}
  {" "}
  <section className={"page-title"} style={{ "backgroundImage": "url(images/background/page-title.jpg)" }}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"title-outer text-center"}>
        {" "}
        <ul className={"page-breadcrumb"}>
          {" "}
          <li>
            <a href={"/"}>
              {"Home"}
            </a>
          </li>
          {" "}
          <li>
            {"Contact"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Contact Us"}
        </h1>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"contact-details"}>
    {" "}
    <div className={"container "}>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-xl-7 col-lg-6"}>
          {" "}
          <div className={"sec-title"}>
            {" "}
            <span className={"sub-title"}>
              {"Send us email"}
            </span>
            {" "}
            <h2>
              {"Feel free to write"}
            </h2>
            {" "}
          </div>
          {" "}
          {" "}
          <form id={"contact-page-form"} name={"contact_form"} className={""} onSubmit={handleSubmit} onReset={clearStatus}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"name"} className={"form-control"} type={"text"} placeholder={"Enter Name"} required={true} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"email"} className={"form-control required email"} type={"email"} placeholder={"Enter Email"} required={true} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"subject"} className={"form-control required"} type={"text"} placeholder={"Enter Subject"} required={true} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"phone"} className={"form-control"} type={"tel"} placeholder={"Enter Phone"} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"mb-3"}>
              {" "}
              <textarea name={"message"} className={"form-control required"} rows={"7"} placeholder={"Enter Message"} required={true}></textarea>
              {" "}
            </div>
            {" "}
            <div className={"mb-5"}>
              {" "}
              <input name={"website"} className={"form-control"} type={"hidden"} defaultValue={""} />
              {" "}
              <button type={"submit"} className={"theme-btn btn-style-one"} data-loading-text={"Please wait..."} disabled={isSubmitting}>
                <span className={"btn-title"}>
                  {isSubmitting ? "Sending..." : "Send message"}
                </span>
              </button>
              {" "}
              <button type={"reset"} className={"theme-btn btn-style-one"}>
                <span className={"btn-title"}>
                  {"Reset"}
                </span>
              </button>
              {" "}
            </div>
            {" "}
          </form>
          {" "}
          {status && (
            <div
              className={`alert ${status.type === "success" ? "alert-success" : "alert-danger"}`}
              role={status.type === "success" ? "status" : "alert"}
            >
              {status.message}
            </div>
          )}
          {" "}
        </div>
        {" "}
        <div className={"col-xl-5 col-lg-6"}>
          {" "}
          <div className={"contact-details__right"}>
            {" "}
            <div className={"sec-title"}>
              {" "}
              <span className={"sub-title"}>
                {"Need any help?"}
              </span>
              {" "}
              <h2>
                {"Get in touch with us"}
              </h2>
              {" "}
              <div className={"text"}>
                {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
              </div>
              {" "}
            </div>
            {" "}
            <ul className={"list-unstyled contact-details__info"}>
              {" "}
              <li>
                {" "}
                <div className={"icon bg-theme-color2"}>
                  {" "}
                  <span className={"lnr-icon-phone-plus"}></span>
                  {" "}
                </div>
                {" "}
                <div className={"text"}>
                  {" "}
                  <h6>
                    {"Have any question?"}
                  </h6>
                  {" "}
                  <a href={"tel:9206226635"}>
                    <span>
                      {"Free"}
                    </span>
                    {" 9206226635"}
                  </a>
                  {" "}
                </div>
                {" "}
              </li>
              {" "}
              <li>
                {" "}
                <div className={"icon"}>
                  {" "}
                  <span className={"lnr-icon-envelope1"}></span>
                  {" "}
                </div>
                {" "}
                <div className={"text"}>
                  {" "}
                  <h6>
                    {"Write email"}
                  </h6>
                  {" "}
                  <a href={"mailto:work.q2tecnologies@gmail.com"}>
                    {"work.q2tecnologies@gmail.com"}
                  </a>
                  {" "}
                </div>
                {" "}
              </li>
              {" "}
              <li>
                {" "}
                <div className={"icon"}>
                  {" "}
                  <span className={"lnr-icon-location"}></span>
                  {" "}
                </div>
                {" "}
                <div className={"text"}>
                  {" "}
                  <h6>
                    {"Visit anytime"}
                  </h6>
                  {" "}
                  <span>
                    {"Sector 127, Mohali, India"}
                  </span>
                  {" "}
                </div>
                {" "}
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"map-section"}>
    {" "}
    <iframe className={"map w-100"} src={"https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Sector%20127%2C%20Mohali%2C%20India&t=&z=14&ie=UTF8&iwloc=B&output=embed"}></iframe>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <SiteFooter />
  {" "}
  {" "}
</div>
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
    </>
  );
}
