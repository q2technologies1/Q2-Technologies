import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { handleSearchSubmit } from "../siteSearch.js";

export const pageTitle = "Page Not Found | Q2 Technologies";
export const pageDescription = "The page you requested could not be found. Visit Q2 Technologies home to continue browsing.";
export const pageRobots = "noindex, follow";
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
    "src": "js/jquery.fancybox.js"
  },
  {
    "src": "js/jquery-ui.js"
  },
  {
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PagePage404() {
  return (
    <>
      {" "}
      <div className={"preloader"}></div>
      {" "}
      <div className={"page-wrapper"}>
  <SiteHeader />
  {" "}
  {" "}
  <section className={""}>
    {" "}
    <div className={"auto-container pt-120 pb-70"}>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-xl-12"}>
          {" "}
          <div className={"error-page__inner"}>
            {" "}
            <div className={"error-page__title-box"}>
              {" "}
              <img src={"images/resource/404.jpg"} alt={""} />
              {" "}
              <h3 className={"error-page__sub-title"}>
                {"Page not found!"}
              </h3>
              {" "}
            </div>
            {" "}
            <p className={"error-page__text"}>
              {"Sorry we can't find that page! The page you are looking "}
              <br />
              {" for\r\n\t\t\t\t\t\t\twas never existed."}
            </p>
            {" "}
            <form className={"error-page__form"} onSubmit={handleSearchSubmit}>
              {" "}
              <div className={"error-page__form-input"}>
                {" "}
                <input type={"search"} name={"search-field"} placeholder={"Search here"} required={true} />
                {" "}
                <button type={"submit"}>
                  <i className={"lnr lnr-icon-magnifier"}></i>
                </button>
                {" "}
              </div>
              {" "}
            </form>
            {" "}
            <a href={"/"} className={"theme-btn btn-style-one shop-now"}>
              <span className={"btn-title"}>
                {"Back to Home"}
              </span>
            </a>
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
  <SiteFooter />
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
      {" "}
    </>
  );
}
