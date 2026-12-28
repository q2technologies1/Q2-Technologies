import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export const pageTitle = "Careers at Q2 Technologies | Join Our Team";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [
  "css/bootstrap.min.css",
  "css/slick-theme.css",
  "css/slick.css",
  "css/style.css",
];
export const pageScripts = [
  { src: "js/jquery.js" },
  { src: "js/popper.min.js" },
  { src: "js/bootstrap.min.js" },
  { src: "js/wow.js" },
  { src: "js/appear.js" },
  { src: "js/script.js" },
];

const values = [
  {
    icon: "fa-lightbulb",
    title: "Stay curious",
    description: "Bring questions, explore new ideas, and keep learning as technology and our clients' needs evolve.",
  },
  {
    icon: "fa-gem",
    title: "Care about craft",
    description: "Pay attention to the details that make digital products clearer, more useful, and easier to trust.",
  },
  {
    icon: "fa-users",
    title: "Build together",
    description: "Share perspectives, communicate openly, and turn thoughtful collaboration into better outcomes.",
  },
];

export default function CareersPage() {
  return (
    <div className={"page-wrapper"}>
      <SiteHeader />
      <main>
        <section
          className={"page-title careers-page-title"}
          style={{ backgroundImage: "url(images/background/page-title.jpg)" }}
        >
          <div className={"auto-container"}>
            <div className={"title-outer text-center"}>
              <ul className={"page-breadcrumb"}>
                <li><a href={"/"}>Home</a></li>
                <li><a href={"/about"}>Company</a></li>
                <li>Careers</li>
              </ul>
              <h1 className={"title"}>Careers</h1>
            </div>
          </div>
        </section>

        <section className={"careers-intro-section"}>
          <div className={"auto-container"}>
            <div className={"careers-intro-grid"}>
              <div className={"careers-intro-copy"}>
                <span className={"sub-title"}>Grow with Q2</span>
                <h2>Bring your ideas to work that matters.</h2>
                <p>
                  We create digital experiences that help businesses move forward.
                  If you care about thoughtful design, useful technology, and doing
                  good work with good people, we would like to hear from you.
                </p>
                <a
                  className={"theme-btn"}
                  href={"mailto:work.q2technologies@gmail.com?subject=Career%20opportunity%20at%20Q2%20Technologies"}
                >
                  {"Introduce yourself"}
                </a>
              </div>
              <div className={"careers-highlight-panel"}>
                <span className={"panel-label"}>Careers at Q2</span>
                <h3>Good work starts with curious people.</h3>
                <p>
                  Every project is a chance to learn, solve a real problem, and
                  make something people enjoy using. Bring your perspective and
                  help shape what we build next.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={"careers-values-section"}>
          <div className={"auto-container"}>
            <div className={"sec-title-two text-center"}>
              <span className={"sub-title"}>How we work</span>
              <h2>A thoughtful way to build and grow</h2>
            </div>
            <div className={"row"}>
              {values.map((value) => (
                <div className={"col-lg-4 col-md-6"} key={value.title}>
                  <article className={"careers-value-card"}>
                    <span className={"icon"} aria-hidden={"true"}>
                      <i className={`fa-solid ${value.icon}`}></i>
                    </span>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={"careers-contact-section"}>
          <div className={"auto-container"}>
            <div className={"sec-title-two text-center"}>
              <span className={"sub-title"}>Start a conversation</span>
              <h2>Interested in working with us?</h2>
              <div className={"text"}>
                Tell us about yourself, your experience, and the kind of work
                you would love to do. We welcome thoughtful introductions.
              </div>
            </div>
            <a
              className={"theme-btn"}
              href={"mailto:work.q2technologies@gmail.com?subject=Career%20opportunity%20at%20Q2%20Technologies"}
            >
              {"Email our team"}
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
