import { useId, useState } from "react";
import { handleSearchSubmit } from "../siteSearch.js";
import { services } from "../services.js";

const orangeLogo = "/images/q2-logo-orange.webp";
const whiteLogo = "/images/q2-technologies-white.webp";
const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Company" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/blogs", label: "Blogs" },
];

const companyPages = [
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
];

const serviceMenuGroups = [
  { title: "AI & Automation", slugs: ["ai-automation", "rag-bot"] },
  {
    title: "Web & Mobile",
    slugs: ["website-development", "web-application-development", "ecommerce-development"],
  },
  {
    title: "Design & Growth",
    slugs: ["ui-ux-design", "seo-digital-marketing", "content-creation"],
  },
  {
    title: "Business Solutions",
    slugs: ["erp-crm-software-development", "website-maintenance-support"],
  },
];

function ServicesNavigationItem() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

  return (
    <li
      className={`services-nav-item${isOpen ? " is-open" : ""}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        if (!hasFocus) setIsOpen(false);
      }}
      onFocus={() => {
        setHasFocus(true);
        setIsOpen(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHasFocus(false);
          setIsOpen(false);
        }
      }}
    >
      <a
        className={"services-nav-trigger"}
        href={"/services"}
        aria-expanded={isOpen}
        onClick={() => {
          setHasFocus(false);
          setIsOpen(false);
        }}
      >
        {"Services"}
        <i className={"fa-solid fa-angle-down services-nav-chevron"} aria-hidden={"true"}></i>
      </a>
      <div className={"services-mega-menu"}>
        <div className={"services-mega-menu-columns"}>
          {serviceMenuGroups.map(({ title, slugs }) => (
            <section className={"services-mega-menu-group"} key={title}>
              <h3>{title}</h3>
              <ul>
                {services.filter((service) => slugs.includes(service.slug)).map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/service-details?service=${service.slug}`}
                      onClick={() => {
                        setHasFocus(false);
                        setIsOpen(false);
                      }}
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </li>
  );
}

function CompanyNavigationItem({ mobile = false } = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const menuId = useId();

  return (
    <li
      className={`company-nav-item${mobile ? " company-nav-item-mobile" : ""}${isOpen ? " is-open" : ""}`}
      onMouseEnter={mobile ? undefined : () => setIsOpen(true)}
      onMouseLeave={mobile ? undefined : () => {
        if (!hasFocus) setIsOpen(false);
      }}
      onFocus={() => {
        if (!mobile) {
          setHasFocus(true);
          setIsOpen(true);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHasFocus(false);
          setIsOpen(false);
        }
      }}
    >
      <button
        className={"company-nav-trigger"}
        type={"button"}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => (mobile ? !open : true))}
      >
        {"Company"}
        <i className={"fa-solid fa-angle-down company-nav-chevron"} aria-hidden={"true"}></i>
      </button>
      <ul className={"company-nav-menu"} id={menuId}>
        {companyPages.map(({ href, label }) => (
          <li key={href}>
            <a href={href} onClick={() => setIsOpen(false)}>{label}</a>
          </li>
        ))}
      </ul>
    </li>
  );
}

function NavigationLinks({ includeServicesMenu = false } = {}) {
  return navigationLinks.map(({ href, label }) => (
    label === "Company"
      ? <CompanyNavigationItem key={href} mobile={!includeServicesMenu} />
      : href === "/services" && includeServicesMenu
      ? <ServicesNavigationItem key={href} />
      : <li key={href}><a href={href}>{label}</a></li>
  ));
}

export default function SiteHeader() {
  return (
<header className={"main-header header-style-three v1"}>
    {" "}
    <div className={"header-top"}>
      {" "}
      <div className={"inner-container"}>
        {" "}
        <div className={"inner-box"}>
          {" "}
          <div className={"top-left"}>
            {" "}
            <ul>
              {" "}
              <li>
                <a href={"mailto:work.q2technologies@gmail.com"}>
                  <i className={"fa fa-envelope"}></i>
                  {"work.q2technologies@gmail.com"}
                </a>
              </li>
              {" "}
              <li>
                <i className={"fa fa-location"}></i>
                {"Sector 74, Industrial Area, Mohali, India"}
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
          <div className={"top-right"}>
            {" "}
            <ul className={"social-list-one"}>
              {" "}
              <li>
                <a href={"https://www.linkedin.com/company/q2technologies"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"LinkedIn"}>
                  <i className={"fab fa-linkedin-in"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"https://www.instagram.com/q2_technologies/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Instagram"}>
                  <i className={"fab fa-instagram"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"https://www.youtube.com/@q2technologiesmohali"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"YouTube"}>
                  <i className={"fab fa-youtube"}></i>
                </a>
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
    <div className={"header-lower"}>
      {" "}
      <div className={"inner-container"}>
        {" "}
        {" "}
        <div className={"main-box"}>
          {" "}
          <div className={"logo-box"}>
            {" "}
            <div className={"logo"}>
              <a href={"/"} className={"site-brand"}>
                <img className={"site-brand-mark"} src={whiteLogo} alt={""} />
                <span className={"site-brand-name"}>Q2 Technologies</span>
              </a>
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"nav-outer"}>
            {" "}
            <nav className={"nav main-menu"}>
              {" "}
              <ul className={"navigation"}>
                <NavigationLinks includeServicesMenu={true} />
              </ul>
              {" "}
            </nav>
            {" "}
            {" "}
          </div>
          {" "}
          <div className={"outer-box"}>
            {" "}
            <div className={"search-btn"}>
              {" "}
              <a href={"#"} className={"search"} aria-label={"Open search"}>
                <i className={"flaticon-search-3"}></i>
              </a>
              {" "}
            </div>
            {" "}
            <div className={"btn"}>
              {" "}
              <a href={"/contact"} className={"theme-btn"}>
                {"Contact Us"}
              </a>
              {" "}
            </div>
            {" "}
            <div className={"mobile-nav-toggler"}>
              {" "}
              <i className={"fa fa-bars"}></i>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
      </div>
      {" "}
    </div>
    {" "}
    <div className={"mobile-menu"}>
      {" "}
      <div className={"menu-backdrop"}></div>
      {" "}
      {" "}
      <nav className={"menu-box"}>
        {" "}
        <div className={"upper-box"}>
          <span className={"mobile-menu-title"}>{"Menu"}</span>
          <button className={"close-btn"} type={"button"} aria-label={"Close menu"}>
            <i className={"icon fa fa-times"}></i>
          </button>
        </div>
        {" "}
        <ul className={"navigation clearfix"}>
          <NavigationLinks />
        </ul>
        {" "}
        <div className={"mobile-menu-footer"}>
          <div className={"mobile-menu-contact-details"}>
            <a className={"mobile-menu-contact-item"} href={"tel:9206226635"}>
              <i className={"fa-solid fa-phone"} aria-hidden={"true"}></i>
              <span>{"9206226635"}</span>
            </a>
            <div className={"mobile-menu-contact-item"}>
              <i className={"fa-solid fa-location-dot"} aria-hidden={"true"}></i>
              <span>{"Sector 74, Industrial Area, Mohali, India"}</span>
            </div>
          </div>
          <a className={"mobile-menu-contact-cta"} href={"/contact"}>{"Contact Us"}</a>
        </div>
        {" "}
        <ul className={"social-links"}>
          {" "}
          <li>
            <a href={"https://www.linkedin.com/company/q2technologies"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"LinkedIn"}>
              <i className={"fab fa-linkedin-in"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"https://www.instagram.com/q2_technologies/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Instagram"}>
              <i className={"fab fa-instagram"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"https://www.youtube.com/@q2technologiesmohali"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"YouTube"}>
              <i className={"fab fa-youtube"}></i>
            </a>
          </li>
          {" "}
        </ul>
        {" "}
      </nav>
      {" "}
    </div>
    {" "}
    {" "}
    {" "}
    <div className={"search-popup"}>
      {" "}
      <span className={"search-back-drop"}></span>
      {" "}
      <button className={"close-search"}>
        <span className={"fa fa-times"}></span>
      </button>
      {" "}
      <div className={"search-inner"}>
        {" "}
        <form onSubmit={handleSearchSubmit}>
          {" "}
          <div className={"form-group"}>
            {" "}
            <input type={"search"} name={"search-field"} defaultValue={""} placeholder={"Search pages, services, projects..."} aria-label={"Search the website"} required={true} />
            {" "}
            <button type={"submit"} aria-label={"Search"}>
              <i className={"fa fa-search"}></i>
            </button>
            {" "}
          </div>
          {" "}
        </form>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
    {" "}
    {" "}
    <div className={"sticky-header"}>
      {" "}
      <div className={"auto-container"}>
        {" "}
        <div className={"inner-container"}>
          {" "}
          {" "}
          <div className={"logo"}>
            {" "}
            <a href={"/"} className={"site-brand"} title={""}>
              <img className={"site-brand-mark"} src={orangeLogo} alt={""} />
              <span className={"site-brand-name"}>Q2 Technologies</span>
            </a>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"nav-outer"}>
            {" "}
            {" "}
            <nav className={"main-menu"}>
              {" "}
              <div className={"navbar-collapse show collapse clearfix"}>
                {" "}
                <ul className={"navigation clearfix"}>
                  <NavigationLinks includeServicesMenu={true} />
                </ul>
                {" "}
              </div>
              {" "}
            </nav>
            {" "}
            {" "}
            {" "}
            <div className={"mobile-nav-toggler"}>
              {" "}
              <i className={"fa fa-bars"}></i>
              {" "}
            </div>
            <a href={"/contact"} className={"sticky-contact-btn"}>
              {"Contact Us"}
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
    {" "}
  </header>
  );
}
