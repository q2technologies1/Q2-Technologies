import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { blogPosts, getBlogHref } from "../blogPosts.js";

export const pageTitle = "Technology, AI & Web Development Insights | Q2 Technologies";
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
    "src": "js/script.js"
  }
];

export default function PageNewsGrid() {
  return (
    <>
      <div className={"preloader"}></div>
      <div className={"page-wrapper"}>
        <SiteHeader />
        <section className={"page-title"} style={{ backgroundImage: "url(images/background/page-title.webp)" }}>
          <div className={"auto-container"}>
            <div className={"title-outer text-center"}>
              <ul className={"page-breadcrumb"}>
                <li><a href={"/"}>{"Home"}</a></li>
                <li>{"Blogs"}</li>
              </ul>
              <h1 className={"title"}>{"Technology, AI & Web Development Insights"}</h1>
             
            </div>
          </div>
        </section>
        <section className={"news-section-three blog-list-section"}>
          <div className={"auto-container"}>
            <div className={"row"}>
              {blogPosts.map((post) => (
                <article
                  className={"news-block-three col-lg-4 col-md-6"}
                  key={post.slug}
                >
                  <div className={"inner-box"}>
                    <div className={"image-box"}>
                      <figure className={"image overlay-anim"}>
                        <a href={getBlogHref(post.slug)}>
                          <img loading={"lazy"} decoding={"async"} src={post.image} alt={post.imageAlt} />
                        </a>
                      </figure>
                      <div className={"outer-box"}>
                        <span className={"blog-card-category"}>{post.category}</span>
                      </div>
                    </div>
                    <div className={"content-box"}>
                      <ul className={"post-info"}>
                        <li>{"Q2 Technologies"}</li>
                        <li>{"Technology insights"}</li>
                      </ul>
                      <h2 className={"title"}>
                        <a href={getBlogHref(post.slug)}>{post.title}</a>
                      </h2>
                      <p className={"blog-card-excerpt"}>{post.excerpt}</p>
                      <a href={getBlogHref(post.slug)} className={"btn"}>
                        <span className={"btn-title"}>
                          {"Read Article "}
                          <i className={"fa fa-arrow-right-long"} aria-hidden={"true"}></i>
                        </span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
