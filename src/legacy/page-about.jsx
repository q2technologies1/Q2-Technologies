import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import IndustriesSection from "../components/IndustriesSection.jsx";

export const pageTitle = "Q2 Technologies | About";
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
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PagePageAbout() {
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
  <section className={"page-title"} style={{ "backgroundImage": "url(images/background/page-title.webp)" }}>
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
            {"About Us"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"About Us"}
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
                <h4 className={"title"}>
                  {"10"}
                </h4>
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
            <div className={"btn-box"}>
              {" "}
              <a href={"/about"} className={"theme-btn"}>
                {"Discover More"}
              </a>
              {" "}
              <div className={"auther-info"}>
                {" "}
                <figure className={"image"}>
                  <a href={"/about"}>
                    <img loading={"lazy"} decoding={"async"} src={"images/resource/auther4-1.png"} alt={""} />
                  </a>
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <h6 className={"title"}>
                    {"Q2 Technologies team"}
                  </h6>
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
  <section className={"services-section-five pt-0"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-two text-center"}>
        {" "}
        <h2>
          {"Digital services designed for growth"}
          <br />
          {"to customer"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/service5-1.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"01"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <div className={"text"}>
                {"Responsive, content-managed websites built around your brand and business goals."}
              </div>
              {" "}
              <a href={"/service-details?service=website-development"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/service5-2.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"02"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"UI/UX Design"}
              </h4>
              {" "}
              <div className={"text"}>
                {"Clear user journeys and interfaces for websites, apps, and digital products."}
              </div>
              {" "}
              <a href={"/service-details?service=ui-ux-design"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/service5-3.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"03"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"Digital Marketing"}
              </h4>
              {" "}
              <div className={"text"}>
                {"SEO and paid social campaigns to improve visibility and reach relevant audiences."}
              </div>
              {" "}
              <a href={"/service-details?service=seo-digital-marketing"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img loading={"lazy"} decoding={"async"} src={"images/resource/service5-4.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"04"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"Web & Mobile Apps"}
              </h4>
              {" "}
              <div className={"text"}>
                {"Custom web and mobile apps that streamline workflows and serve your customers."}
              </div>
              {" "}
              <a href={"/service-details?service=web-application-development"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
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
  <IndustriesSection />
  {" "}
  {" "}
  {" "}
  <section className={"clients-section-five"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      {" "}
      <ul className={"clients-carousel"}>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img loading={"lazy"} decoding={"async"} src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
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
    </>
  );
}
