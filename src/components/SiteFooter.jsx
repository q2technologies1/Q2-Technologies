import CopyrightLinks from "./CopyrightLinks.jsx";
import { services } from "../services.js";

const orangeLogo = "/images/q2-logo-orange.webp";

const footerServiceSlugs = [
  "website-development",
  "web-application-development",
  "erp-crm-software-development",
  "seo-digital-marketing",
  "content-creation",
  "ai-automation",
];

export default function SiteFooter() {
  return (
    <footer className={"main-footer footer-style-three"}>
      <div className={"widgets-section"}>
        <div className={"auto-container"}>
          <div className={"row"}>
            <div className={"footer-column col-lg-3 col-md-6 col-sm-12"}>
              <div className={"footer-widget about-widget"}>
                <div className={"widget-content"}>
                  <div className={"logo"}>
                    <a href={"/"} className={"site-brand footer-site-brand"}>
                      <img className={"site-brand-mark"} src={orangeLogo} alt={""} />
                      <span className={"site-brand-name"}>{"Q2 Technologies"}</span>
                    </a>
                  </div>
                  <div className={"text"}>
                    {"We create clear, reliable digital experiences for businesses ready to grow."}
                  </div>
                  <ul className={"social-icon-two"}>
                    <li><a href={"https://www.linkedin.com/company/q2technologies"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"LinkedIn"}><i className={"fab fa-linkedin-in"}></i></a></li>
                    <li><a href={"https://www.instagram.com/q2_technologies/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Instagram"}><i className={"fab fa-instagram"}></i></a></li>
                    <li><a href={"https://www.youtube.com/@q2technologiesmohali"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"YouTube"}><i className={"fab fa-youtube"}></i></a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={"footer-column col-lg-2 col-md-6 col-sm-12 mb-0"}>
              <div className={"footer-widget links-widget"}>
                <h4 className={"widget-title"}>{"Explore"}</h4>
                <div className={"widget-content"}>
                  <ul className={"user-links"}>
                    <li><a href={"/about"}>{"About"}</a></li>
                    <li><a href={"/careers"}>{"Careers"}</a></li>
                    <li><a href={"/projects"}>{"Case stories"}</a></li>
                    <li><a href={"/news-grid"}>{"Latest news"}</a></li>
                    <li><a href={"/contact"}>{"Contact"}</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={"footer-column col-lg-4 col-md-6 col-sm-12 mb-0"}>
              <div className={"footer-widget links-widget"}>
                <h4 className={"widget-title"}>{"Services"}</h4>
                <div className={"widget-content"}>
                  <ul className={"user-links"}>
                    {services.filter((service) => footerServiceSlugs.includes(service.slug)).map((service) => (
                      <li key={service.slug}>
                        <a href={`/service-details?service=${service.slug}`}>{service.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className={"footer-column col-lg-3 col-md-6 col-sm-12 mb-0"}>
              <div className={"footer-widget contact-widget"}>
                <h4 className={"widget-title"}>{"Contact"}</h4>
                <div className={"widget-content"}>
                  <div className={"text"}>
                    <i className={"fa-solid fa-location-dot footer-contact-icon"} aria-hidden={"true"}></i>
                    {"Sector 74, Industrial Area, Mohali, India"}
                  </div>
                  <ul className={"contact-info"}>
                    <li>
                      <a href={"#"}>
                        <i className={"fa-solid fa-phone footer-contact-icon"} aria-hidden={"true"}></i>
                        {"9206226635"}
                      </a>
                    </li>
                    <li>
                      <a href={"mailto:work.q2technologies@gmail.com"}>
                        <i className={"fa-solid fa-envelope footer-contact-icon"} aria-hidden={"true"}></i>
                        <span className={"footer-contact-email"}>{"work.q2technologies@gmail.com"}</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={"footer-bottom"}>
        <div className={"auto-container"}>
          <div className={"inner-container"}>
            <CopyrightLinks />
            <button
              type={"button"}
              className={"back-to-top-button"}
              aria-label={"Scroll to top"}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <i className={"fa-sharp fa-solid fa-arrow-up"}></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
