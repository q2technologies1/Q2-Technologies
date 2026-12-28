import { useState } from "react";
import { handleSearchSubmit } from "../siteSearch.js";
import { services } from "../services.js";

const orangeLogo = "/images/q2-logo-orange.webp";
const whiteLogo = "/images/q2-technologies-white.webp";
const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/news-grid", label: "Blogs" },
];

const serviceMenuGroups = [
  { title: "AI & Automation", slugs: ["ai-automation"] },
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
      <button
        className={"services-nav-trigger"}
        type={"button"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        {"Services"}
        <i className={"fa-solid fa-angle-down services-nav-chevron"} aria-hidden={"true"}></i>
      </button>
      <div className={"services-mega-menu"}>
        <div className={"services-mega-menu-header"}>
          <h2>{"Our Services"}</h2>
          <a
            className={"services-all-link"}
            href={"/services"}
            onClick={() => {
              setHasFocus(false);
              setIsOpen(false);
            }}
          >
            {"All Services"}
            <i className={"fa-solid fa-arrow-right"} aria-hidden={"true"}></i>
          </a>
        </div>
        <div className={"services-mega-menu-columns"}>
          {serviceMenuGroups.map(({ title, slugs }) => (
            <section className={"services-mega-menu-group"} key={title}>
              <h3>{title}</h3>
              <ul>
                {services.filter((service) => slugs.includes(service.slug)).map((service) => (
                  <li key={service.slug}>
                    <a href={`/service-details?service=${service.slug}`}>{service.title}</a>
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

function NavigationLinks({ includeServicesMenu = false } = {}) {
  return navigationLinks.map(({ href, label }) => (
    href === "/services" && includeServicesMenu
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
                <i className={"fa fa-envelope"}></i>
                {"work.q2tecnologies@gmail.com"}
              </li>
              {" "}
              <li>
                <i className={"fa fa-location"}></i>
                {"Sector 127, Mohali, India"}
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
                <a href={"#"}>
                  <i className={"fab fa-twitter"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"}>
                  <i className={"fab fa-facebook"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"}>
                  <i className={"fab fa-pinterest-p"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"}>
                  <i className={"fab fa-instagram"}></i>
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
              <a href={"#"} className={"search"}>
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
              <span>{"Sector 127, Mohali, India"}</span>
            </div>
          </div>
          <a className={"mobile-menu-contact-cta"} href={"/contact"}>{"Contact Us"}</a>
        </div>
        {" "}
        <ul className={"social-links"}>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-twitter"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-facebook-f"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-pinterest"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-instagram"}></i>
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
