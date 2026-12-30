import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { useCareerForm } from "../careerForm.js";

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
  const { handleSubmit, status, isSubmitting } = useCareerForm();

  return (
    <div className={"page-wrapper"}>
      <SiteHeader />
      <main>
        <section
          className={"page-title careers-page-title"}
          style={{ backgroundImage: "url(images/background/page-title.webp)" }}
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
                  href={"#career-application"}
                >
                  {"Apply now"}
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

        <section className={"careers-application-section"} id={"career-application"}>
          <div className={"auto-container"}>
            <div className={"sec-title-two text-center"}>
              <span className={"sub-title"}>Start a conversation</span>
              <h2>Apply to join our team</h2>
              <div className={"text"}>
                Share your details, the position you are interested in, and your CV.
              </div>
            </div>
            <form
              className={"career-application-form"}
              onSubmit={handleSubmit}
              encType={"multipart/form-data"}
            >
              <div className={"row"}>
                <div className={"col-md-6 career-form-field"}>
                  <label htmlFor={"career-name"}>{"Name"}</label>
                  <input
                    id={"career-name"}
                    className={"form-control"}
                    name={"name"}
                    type={"text"}
                    autoComplete={"name"}
                    maxLength={100}
                    required={true}
                  />
                </div>
                <div className={"col-md-6 career-form-field"}>
                  <label htmlFor={"career-email"}>{"Email"}</label>
                  <input
                    id={"career-email"}
                    className={"form-control"}
                    name={"email"}
                    type={"email"}
                    autoComplete={"email"}
                    maxLength={254}
                    required={true}
                  />
                </div>
                <div className={"col-md-6 career-form-field"}>
                  <label htmlFor={"career-phone"}>{"Phone"}</label>
                  <input
                    id={"career-phone"}
                    className={"form-control"}
                    name={"phone"}
                    type={"tel"}
                    autoComplete={"tel"}
                    maxLength={40}
                    required={true}
                  />
                </div>
                <div className={"col-md-6 career-form-field"}>
                  <label htmlFor={"career-position"}>{"Position applied for"}</label>
                  <input
                    id={"career-position"}
                    className={"form-control"}
                    name={"position"}
                    type={"text"}
                    maxLength={120}
                    required={true}
                  />
                </div>
                <div className={"col-12 career-form-field"}>
                  <label htmlFor={"career-cv"}>{"Upload CV"}</label>
                  <input
                    id={"career-cv"}
                    className={"form-control"}
                    name={"cv"}
                    type={"file"}
                    accept={".pdf,.doc,.docx"}
                    aria-describedby={"career-cv-help"}
                    required={true}
                  />
                  <small className={"career-form-help"} id={"career-cv-help"}>
                    {"PDF, DOC, or DOCX. Maximum file size: 8 MB."}
                  </small>
                </div>
                <div className={"col-12 career-form-field"}>
                  <label htmlFor={"career-message"}>{"Description or message (optional)"}</label>
                  <textarea
                    id={"career-message"}
                    className={"form-control"}
                    name={"message"}
                    rows={6}
                    maxLength={5000}
                  ></textarea>
                </div>
              </div>
              <button
                className={"theme-btn btn-style-one"}
                type={"submit"}
                disabled={isSubmitting}
              >
                <span className={"btn-title"}>
                  {isSubmitting ? "Submitting..." : "Submit application"}
                </span>
              </button>
              {status && (
                <div
                  className={`alert ${status.type === "success" ? "alert-success" : "alert-danger"}`}
                  role={status.type === "success" ? "status" : "alert"}
                >
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
