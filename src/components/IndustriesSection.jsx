const industries = [
  {
    title: "Healthcare",
    description: "Clear, patient-friendly websites and digital experiences for healthcare providers.",
    icon: "fa-heart-pulse",
  },
  {
    title: "Beauty & Wellness",
    description: "Booking-ready websites and customer journeys for salons, spas, and wellness brands.",
    icon: "fa-spa",
  },
  {
    title: "Retail & E-commerce",
    description: "Online storefronts that make product discovery and shopping simple.",
    icon: "fa-bag-shopping",
  },
  {
    title: "Education",
    description: "Digital platforms that help schools and learning providers reach their communities.",
    icon: "fa-graduation-cap",
  },
  {
    title: "Real Estate",
    description: "Property experiences that showcase listings and help generate qualified enquiries.",
    icon: "fa-house",
  },
  {
    title: "Professional Services",
    description: "Credibility-building websites that clearly explain your expertise and services.",
    icon: "fa-briefcase",
  },
  {
    title: "Hospitality & Food",
    description: "Useful digital experiences for restaurants, hotels, and hospitality businesses.",
    icon: "fa-utensils",
  },
  {
    title: "Manufacturing & Logistics",
    description: "Websites and tools that support business operations and customer communication.",
    icon: "fa-truck-fast",
  },
];

export default function IndustriesSection() {
  return (
    <section className={"industries-section"}>
      <div className={"auto-container"}>
        <div className={"industries-section-heading"}>
          <span className={"industries-eyebrow"}>{"Industries We Serve"}</span>
          <h2>{"Digital solutions for the industries shaping everyday life"}</h2>
          <p>{"We tailor websites, apps, and digital services to the needs of the people and businesses in your industry."}</p>
        </div>
        <div className={"industries-grid"}>
          {industries.map(({ title, description, icon }) => (
            <article className={"industry-card"} key={title}>
              <div className={"industry-icon"} aria-hidden={"true"}>
                <i className={`fa-solid ${icon}`}></i>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
