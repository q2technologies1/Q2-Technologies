import { useEffect } from "react";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import IndustriesSection from "../components/IndustriesSection.jsx";
import { useContactForm } from "../contactForm.js";
import { projects } from "../projects.js";

export const pageTitle = "Q2 Technologies - Web Development & Digital Marketing | Home Page 01";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [
  "css/bootstrap.min.css",
  "css/slick-theme.css",
  "css/slick.css",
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
    "src": "js/slick.min.js"
  },
  {
    "src": "js/slick-animation.min.js"
  },
  {
    "src": "js/jquery.fancybox.js"
  },
  {
    "src": "js/progress-bar.js"
  },
  {
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/mixitup.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PageIndex() {
  const { handleSubmit, status, isSubmitting } = useContactForm();

  useEffect(() => {
    const pageContent = document.querySelector(".page-wrapper");
    if (!pageContent) return undefined;

    const updateSlideInertness = () => {
      pageContent.querySelectorAll(".slick-slide").forEach((slide) => {
        slide.inert = slide.getAttribute("aria-hidden") === "true";
      });
    };
    const observer = new MutationObserver(updateSlideInertness);
    observer.observe(pageContent, {
      attributes: true,
      attributeFilter: ["aria-hidden"],
      childList: true,
      subtree: true,
    });
    updateSlideInertness();

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {" "}
      {" "}
      <div className={"page-wrapper"}>
  {" "}
  {" "}
  <SiteHeader />
  <main>
  {" "}
  {" "}
  {" "}
  <section className={"banner-section homepage-hero-banner"}>
    {" "}
    <div className={"banner-slider"}>
      {" "}
      <div className={"banner-slide"}>
        {" "}
        <img loading={"eager"} fetchPriority={"high"} decoding={"async"} src={"images/banner/banner-1.webp"} alt={""} />
        {" "}
        <div className={"outer-box"}>
          {" "}
          <div className={"auto-container"}>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h1 className={"homepage-hero-title"}>
                {"Websites that help "}
                <span>
                  {"your business grow"}
                </span>
              </h1>
              <p className={"banner-description"}>
                {"Make a confident first impression with fast, responsive websites designed around your goals."}
              </p>
              {" "}
              <a href={"/about"} className={"theme-btn"}>
                {"Discover More"}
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
      <div className={"banner-slide"}>
        {" "}
        <img loading={"lazy"} decoding={"async"} src={"images/banner/banner-1.webp"} alt={""} />
        {" "}
        <div className={"outer-box"}>
          {" "}
          <div className={"auto-container"}>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h1 className={"homepage-hero-title"}>
                {"Web apps designed to "}
                <span>
                  {"simplify your work"}
                </span>
              </h1>
              <p className={"banner-description"}>
                {"Bring customer journeys and everyday workflows together with practical, purpose-built tools."}
              </p>
              {" "}
              <a href={"/about"} className={"theme-btn"}>
                {"Discover More"}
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
      <div className={"banner-slide"}>
        {" "}
        <img loading={"lazy"} decoding={"async"} src={"images/banner/banner-1.webp"} alt={""} />
        {" "}
        <div className={"outer-box"}>
          {" "}
          <div className={"auto-container"}>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h1 className={"homepage-hero-title"}>
                {"Digital marketing that "}
                <span>
                  {"reaches the right audience"}
                </span>
              </h1>
              <p className={"banner-description"}>
                {"Grow your online visibility with SEO and campaigns that connect you with more customers."}
              </p>
              {" "}
              <a href={"/about"} className={"theme-btn"}>
                {"Discover More"}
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
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"marquee-section"}>
    {" "}
    <div className={"inner-container"}>
      {" "}
      <div className={"marquee"}>
        {" "}
        <div className={"marquee-block"}>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*Transform ideas into reality"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*INSPIRED WITH CREATIVITY "}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*Design & development craft"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*unlock the potential"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*Transform ideas into reality"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"marquee-block"}>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*Transform ideas into reality"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*INSPIRED WITH CREATIVITY "}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*Design & development craft"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*unlock the potential"}
              </a>
            </p>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"content-box"}>
            {" "}
            <p className={"title"}>
              <a href={"/about"}>
                {"*Transform ideas into reality"}
              </a>
            </p>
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
  <section className={"about-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"image-column col-lg-6 wow fadeInRight"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/about"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/about4-1.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <figure className={"image-2 overlay-anim"}>
                <a href={"/about"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/about4-2.png"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"exp-box bounce-y"}>
                {" "}
                <figure className={"image"}>
                  <a href={"/about"}>
                    <img loading={"lazy"} decoding={"async"} src={"images/resource/icon1-1.png"} alt={""} />
                  </a>
                </figure>
                {" "}
                <div className={"title"}>
                  {"10"}
                </div>
                {" "}
                <span>
                  {"Core services"}
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"content-column col-lg-6 wow fadeInLeft"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <h2 className={"title"}>
              {"We build digital solutions that move your business forward"}
            </h2>
            {" "}
            <div className={"text"}>
              {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
            </div>
            {" "}
            <ul className={"about-list"}>
              {" "}
              <li>
                <i className={"fa-solid fa-check"}></i>
                {"Most easy premium web design process"}
              </li>
              {" "}
              <li>
                <i className={"fa-solid fa-check"}></i>
                {"Research & development before starting"}
              </li>
              {" "}
              <li>
                <i className={"fa-solid fa-check"}></i>
                {"Making a quality design ideas"}
              </li>
              {" "}
            </ul>
            {" "}
            <div className={"btn-box d-sm-flex align-items-center justify-content-start"}>
              {" "}
              <a href={"/about"} className={"theme-btn"}>
                {"Discover More"}
              </a>
              {" "}
              <div className={"auther-info ms-sm-5 ms-lg-2 ms-xl-5"}>
                {" "}
                <figure className={"image"}>
                  <a href={"/about"}>
                    <img loading={"lazy"} decoding={"async"} src={"images/resource/auther4-1.png"} alt={""} />
                  </a>
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <p className={"title"}>
                    {"Q2 Technologies team"}
                  </p>
                  {" "}
                  <span>
                    {"Strategy & development"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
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
  <section className={"services-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-two text-center"}>
        {" "}
        <h2>
          {"Digital services built around your goals"}
          <br />
          {"for your business"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"service-block col-lg-4 col-sm-6 wow fadeInUp"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/servicev1-1.jpg"} alt={""} />
              </figure>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img loading={"lazy"} decoding={"async"} src={"images/resource/roller.png"} alt={""} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h3 className={"title"}>
                <a href={"/service-details?service=seo-digital-marketing"}>
                  {"Digital Marketing"}
                </a>
              </h3>
              {" "}
              <div className={"text"}>
                {"Build search visibility and reach relevant audiences with coordinated SEO and paid campaigns."}
              </div>
              {" "}
              <a href={"/service-details?service=seo-digital-marketing"} className={"view-more"}>
                {"view more"}
                <i className={"fa fa-arrow-right"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block col-lg-4 col-sm-6 wow fadeInUp"} data-wow-delay={"200ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/servicev1-2.jpg"} alt={""} />
              </figure>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img loading={"lazy"} decoding={"async"} src={"images/resource/roller-2.png"} alt={""} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h3 className={"title"}>
                <a href={"/service-details?service=web-application-development"}>
                  {"Web & Mobile Apps"}
                </a>
              </h3>
              {" "}
              <div className={"text"}>
                {"Build web and mobile apps that streamline workflows and serve your customers."}
              </div>
              {" "}
              <a href={"/service-details?service=web-application-development"} className={"view-more"}>
                {"view more"}
                <i className={"fa fa-arrow-right"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block col-lg-4 col-sm-6 wow fadeInUp"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/servicev1-3.jpg"} alt={""} />
              </figure>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img loading={"lazy"} decoding={"async"} src={"images/resource/roller-3.png"} alt={""} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h3 className={"title"}>
                <a href={"/service-details?service=website-development"}>
                  {"Website Development"}
                </a>
              </h3>
              {" "}
              <div className={"text"}>
                {"Tailored solutions that combine strategy, thoughtful design, reliable technology, and ongoing support."}
              </div>
              {" "}
              <a href={"/service-details?service=website-development"} className={"view-more"}>
                {"view more"}
                <i className={"fa fa-arrow-right"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      <div className={"home-services-all"}>
        <a href={"/services"} className={"theme-btn"}>{"View All Services"}</a>
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <IndustriesSection />
  {" "}
  {" "}
  {" "}
  <section className={"project-section home-project-showcase"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-two"}>
        {" "}
        <h2>
          {"Our Latest Working "}
          <br className={"d-none d-xl-block"} />
          {"Showcase"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"outer-box"}>
        {" "}
        <div className={"row project-slider-v1 home-project-slider-v1"}>
          {projects.map((project, index) => {
            const projectDetailsUrl = `/project-details?project=${project.id}`;
            return (
              <div
                className={"project-block project-block-three home-project-card col-lg-6 col-md-6 wow fadeInUp"}
                key={project.id}
                data-wow-delay={`${index * 200}ms`}
              >
                <div className={"inner-box"}>
                  <div className={"image-box"}>
                    <figure className={"image overlay-anim"}>
                      <img loading={"lazy"} decoding={"async"} src={project.image} alt={project.imageAlt} />
                    </figure>
                  </div>
                  <div className={"content-box"}>
                    <span>{project.category}</span>
                    <h3 className={"title"}>{project.name}</h3>
                    <a
                      href={projectDetailsUrl}
                      className={"more"}
                      aria-label={`View ${project.name} project details`}
                    >
                      <i className={"fa fa-arrow-right-long"}></i>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {" "}
      </div>
      <div className={"home-projects-all"}>
        <a href={"/projects"} className={"theme-btn"}>{"View All Projects"}</a>
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"fun-fact-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"counter-block col-lg-3 col-6 wow fadeInUp"}>
          {" "}
          <div className={"inner"}>
            {" "}
            <div className={"icon-box"}>
              <i className={"icon flaticon-workers"}></i>
            </div>
            {" "}
            <div className={"count-box"}>
              <span className={"count-text"} data-speed={"3000"} data-stop={"420"}>
                {"0"}
              </span>
            </div>
            {" "}
            <p className={"counter-title"}>
              {"Projects Completed"}
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"counter-block col-lg-3 col-6 wow fadeInUp"} data-wow-delay={"200ms"}>
          {" "}
          <div className={"inner"}>
            {" "}
            <div className={"icon-box"}>
              <i className={"icon flaticon-bar-chart-1"}></i>
            </div>
            {" "}
            <div className={"count-box"}>
              <span className={"count-text"} data-speed={"3000"} data-stop={"980"}>
                {"0"}
              </span>
            </div>
            {" "}
            <p className={"counter-title"}>
              {"Satisfied Clients"}
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"counter-block col-lg-3 col-6 wow fadeInUp"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner"}>
            {" "}
            <div className={"icon-box"}>
              <i className={"icon flaticon-title"}></i>
            </div>
            {" "}
            <div className={"count-box"}>
              <span className={"count-text"} data-speed={"3000"} data-stop={"380"}>
                {"0"}
              </span>
            </div>
            {" "}
            <p className={"counter-title"}>
              {"Expert Teams"}
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"counter-block col-lg-3 col-6 wow fadeInUp"} data-wow-delay={"600ms"}>
          {" "}
          <div className={"inner"}>
            {" "}
            <div className={"icon-box"}>
              <i className={"icon flaticon-love-planet"}></i>
            </div>
            {" "}
            <div className={"count-box"}>
              <span className={"count-text"} data-speed={"3000"} data-stop={"8760"}>
                {"0"}
              </span>
            </div>
            {" "}
            <p className={"counter-title"}>
              {"repeat customers"}
            </p>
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
  <section className={"progress-section pt-0 pb-0"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row g-0"}>
        {" "}
        {" "}
        <div className={"image-column col-lg-6 wow fadeInRight"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/progress1-1.jpg"} alt={""} />
              </figure>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"content-column col-lg-6 wow fadeInLeft"}>
          {" "}
          <div className={" inner-column"}>
            {" "}
            <div className={"outer-box skills"}>
              {" "}
              <div className={"sec-title"}>
                {" "}
                <h2>
                  {"Full Expert In All Technical Work"}
                </h2>
                {" "}
                <div className={"text"}>
                  {" Interior of volumes space air proportion with certains light and mood these interiors are meant to last forevere you need to sure there isn't anything embarrassing hidden in the middle of text. "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"skills"}>
                {" "}
                {" "}
                <div className={"skill-item"}>
                  {" "}
                  <div className={"skill-header"}>
                    {" "}
                    <h3 className={"skill-title"}>
                      {"Digital Strategy"}
                    </h3>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  <div className={"skill-bar"}>
                    {" "}
                    <div className={"bar-inner"}>
                      {" "}
                      <div className={"bar progress-line"} data-width={"93"}>
                        {" "}
                        <div className={"skill-percentage"}>
                          {" "}
                          <div className={"count-box"}>
                            <span className={"count-text"} data-speed={"3000"} data-stop={"93"}>
                              {"0"}
                            </span>
                            {"%"}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"skills"}>
                {" "}
                {" "}
                <div className={"skill-item"}>
                  {" "}
                  <div className={"skill-header"}>
                    {" "}
                    <h3 className={"skill-title"}>
                      {"Ariticial Intelligence"}
                    </h3>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  <div className={"skill-bar"}>
                    {" "}
                    <div className={"bar-inner"}>
                      {" "}
                      <div className={"bar progress-line"} data-width={"85"}>
                        {" "}
                        <div className={"skill-percentage"}>
                          {" "}
                          <div className={"count-box"}>
                            <span className={"count-text"} data-speed={"3000"} data-stop={"93"}>
                              {"0"}
                            </span>
                            {"%"}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"skills"}>
                {" "}
                {" "}
                <div className={"skill-item"}>
                  {" "}
                  <div className={"skill-header"}>
                    {" "}
                    <h3 className={"skill-title"}>
                      {"Web Development"}
                    </h3>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  <div className={"skill-bar"}>
                    {" "}
                    <div className={"bar-inner"}>
                      {" "}
                      <div className={"bar progress-line"} data-width={"95"}>
                        {" "}
                        <div className={"skill-percentage"}>
                          {" "}
                          <div className={"count-box"}>
                            <span className={"count-text"} data-speed={"3000"} data-stop={"93"}>
                              {"0"}
                            </span>
                            {"%"}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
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
  <section className={"testimonial-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-two text-center"}>
        {" "}
        <h2>
          {"What our clients say"}
          <br />
          {"Talking About us."}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row testi-slider"}>
        {" "}
        {" "}
        <div className={"testimonial-block col-md-6 wow fadeInRight"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <figure className={"image"}>
              <img loading={"lazy"} decoding={"async"} src={"images/resource/testiv1-1.png"} alt={""} />
            </figure>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"rating"}>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
              </ul>
              {" "}
              <div className={"text"}>
                {" Interior of volumes space air proportion with certains light and mood these interiors are meant to last forevere you need "}
              </div>
              {" "}
              <div className={"auther-info"}>
                {" "}
                <h3 className={"name"}>
                  {"Angilin Mark"}
                </h3>
                {" "}
                <span>
                  {"Business CEO"}
                </span>
                {" "}
              </div>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <figure className={"image-2"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/testi-icon.png"} alt={""} />
                </figure>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"testimonial-block col-md-6 wow fadeInRight"} data-wow-delay={"200ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <figure className={"image"}>
              <img loading={"lazy"} decoding={"async"} src={"images/resource/testiv1-2.png"} alt={""} />
            </figure>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"rating"}>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
              </ul>
              {" "}
              <div className={"text"}>
                {" Interior of volumes space air proportion with certains light and mood these interiors are meant to last forevere you need "}
              </div>
              {" "}
              <div className={"auther-info"}>
                {" "}
                <h3 className={"name"}>
                  {"Angilin Mark"}
                </h3>
                {" "}
                <span>
                  {"Business CEO"}
                </span>
                {" "}
              </div>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <figure className={"image-2"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/testi-icon.png"} alt={""} />
                </figure>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"testimonial-block col-md-6 wow fadeInRight"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <figure className={"image"}>
              <img loading={"lazy"} decoding={"async"} src={"images/resource/testiv1-1.png"} alt={""} />
            </figure>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"rating"}>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
              </ul>
              {" "}
              <div className={"text"}>
                {" Interior of volumes space air proportion with certains light and mood these interiors are meant to last forevere you need "}
              </div>
              {" "}
              <div className={"auther-info"}>
                {" "}
                <h3 className={"name"}>
                  {"Angilin Mark"}
                </h3>
                {" "}
                <span>
                  {"Business CEO"}
                </span>
                {" "}
              </div>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <figure className={"image-2"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/testi-icon.png"} alt={""} />
                </figure>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"testimonial-block col-md-6 wow fadeInRight"} data-wow-delay={"600ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <figure className={"image"}>
              <img loading={"lazy"} decoding={"async"} src={"images/resource/testiv1-2.png"} alt={""} />
            </figure>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"rating"}>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
                <li>
                  <i className={"fa fa-star"}></i>
                </li>
                {" "}
              </ul>
              {" "}
              <div className={"text"}>
                {" Interior of volumes space air proportion with certains light and mood these interiors are meant to last forevere you need "}
              </div>
              {" "}
              <div className={"auther-info"}>
                {" "}
                <h3 className={"name"}>
                  {"Angilin Mark"}
                </h3>
                {" "}
                <span>
                  {"Business CEO"}
                </span>
                {" "}
              </div>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <figure className={"image-2"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/testi-icon.png"} alt={""} />
                </figure>
                {" "}
              </div>
              {" "}
            </div>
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
  <section className={"clients-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      {" "}
      <ul className={"clients-carousel"}>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-two"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
      </ul>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"contact-section-two"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"form-column col-lg-7 wow fadeInLeft"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            {" "}
            <div className={"contact-form wow fadeInLeft"}>
              {" "}
              <div className={"sec-title-two light"}>
                {" "}
                <h2>
                  {"Have Any Problem Don’t "}
                  <br className={"d-none d-lg-block"} />
                  {"Hesitate "}
                </h2>
                {" "}
              </div>
              {" "}
              {" "}
              <form id={"homepage-contact-form"} onSubmit={handleSubmit}>
                {" "}
                <div className={"row"}>
                  {" "}
                  <div className={"form-group col-lg-6"}>
                    {" "}
                    <div className={"input-outer"}>
                      {" "}
                      <input type={"text"} name={"name"} placeholder={"Your name"} required={true} />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className={"form-group col-lg-6"}>
                    {" "}
                    <div className={"input-outer"}>
                      {" "}
                      <input type={"email"} name={"email"} placeholder={"E-mail Address"} required={true} />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className={"form-group col-lg-6"}>
                    {" "}
                    <div className={"input-outer"}>
                      {" "}
                      <input type={"tel"} name={"phone"} placeholder={"Phone Number"} required={true} />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className={"form-group col-lg-6"}>
                    {" "}
                    <div className={"input-outer"}>
                      {" "}
                      <input type={"text"} name={"subject"} placeholder={"Your Problem"} required={true} />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className={"form-group col-lg-12"}>
                    {" "}
                    <div className={"input-outer"}>
                      {" "}
                      <textarea name={"message"} placeholder={"Write a message"} required={true}></textarea>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <input name={"website"} type={"hidden"} defaultValue={""} />
                  {status && (
                    <div className={"form-group col-lg-12"}>
                      <div
                        className={`alert ${status.type === "success" ? "alert-success" : "alert-danger"}`}
                        role={status.type === "success" ? "status" : "alert"}
                      >
                        {status.message}
                      </div>
                    </div>
                  )}
                  {" "}
                  <div className={"form-group col-lg-5"}>
                    <button className={"theme-btn"} type={"submit"} name={"submit-form"} disabled={isSubmitting}>
                      <span className={"btn-title"}>
                        {isSubmitting ? "Sending..." : "Send message"}
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </form>
              {" "}
            </div>
            {" "}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"map-column col-lg-5"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"goole-iframe"}>
              {" "}
              <iframe
                title={"Map showing Q2 Technologies in Sector 74, Mohali"}
                src={"https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Sector%2074%2C%20Industrial%20Area%2C%20Mohali%2C%20India&t=&z=14&ie=UTF8&iwloc=B&output=embed"}
              >
                {" "}
              </iframe>
              {" "}
            </div>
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
  <section className={"news-section-three home-blog-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title text-center"}>
        {" "}
        <h2>
          {"Blogs & insights"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/blog/best-development-company-chandigarh"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/news2-1.jpg"} alt={"Business team discussing a digital development project"} />
                </a>
              </figure>
              {" "}
              <div className={"outer-box"}>
                {" "}
                <div className={"date"}>
                  {" "}
                  <span className={"title"}>
                    {"10"}
                  </span>
                  {" "}
                  <span>
                    {"Technology"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"post-info"}>
                {" "}
                <li>
                  {"Q2 Technologies"}
                </li>
                {" "}
                <li>
                  {"Technology insights"}
                </li>
                {" "}
              </ul>
              {" "}
              <h3 className={"title"}>
                <a href={"/blog/best-development-company-chandigarh"}>
                  {"Best Development Company in Chandigarh: How to Choose the Right Partner"}
                </a>
              </h3>
              {" "}
              <a href={"/blog/best-development-company-chandigarh"} className={"btn"}>
                <span className={"btn-title"}>
                  {"Read More "}
                  <i className={"fa fa-arrow-right-long"}></i>
                </span>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"200ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/blog/best-development-company-mohali"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/news2-2.jpg"} alt={"Professionals reviewing a business technology project"} />
                </a>
              </figure>
              {" "}
              <div className={"outer-box"}>
                {" "}
                <div className={"date"}>
                  {" "}
                  <span className={"title"}>
                    {"20"}
                  </span>
                  {" "}
                  <span>
                    {"Mohali"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"post-info"}>
                {" "}
                <li>
                  {"Q2 Technologies"}
                </li>
                {" "}
                <li>
                  {"Technology insights"}
                </li>
                {" "}
              </ul>
              {" "}
              <h3 className={"title"}>
                <a href={"/blog/best-development-company-mohali"}>
                  {"Best Development Company in Mohali: A Guide for Growing Businesses"}
                </a>
              </h3>
              {" "}
              <a href={"/blog/best-development-company-mohali"} className={"btn"}>
                <span className={"btn-title"}>
                  {"Read More "}
                  <i className={"fa fa-arrow-right-long"}></i>
                </span>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/blog/web-development-mohali-business-website"}>
                  <img loading={"lazy"} decoding={"async"} src={"images/resource/news2-3.jpg"} alt={"Laptop displaying a modern business website"} />
                </a>
              </figure>
              {" "}
              <div className={"outer-box"}>
                {" "}
                <div className={"date"}>
                  {" "}
                  <span className={"title"}>
                    {"30"}
                  </span>
                  {" "}
                  <span>
                    {"Web Development"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"post-info"}>
                {" "}
                <li>
                  {"Q2 Technologies"}
                </li>
                {" "}
                <li>
                  {"Technology insights"}
                </li>
                {" "}
              </ul>
              {" "}
              <h3 className={"title"}>
                <a href={"/blog/web-development-mohali-business-website"}>
                  {"Web Development in Mohali: What Every Business Website Needs"}
                </a>
              </h3>
              {" "}
              <a href={"/blog/web-development-mohali-business-website"} className={"btn"}>
                <span className={"btn-title"}>
                  {"Read More "}
                  <i className={"fa fa-arrow-right-long"}></i>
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
    </div>
    {" "}
  </section>
  {" "}
  </main>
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
      {" "}
    </>
  );
}
