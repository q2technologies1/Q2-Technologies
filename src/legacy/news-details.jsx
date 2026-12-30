import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { blogPosts, getBlogBySlug, getBlogHref } from "../blogPosts.js";

export const pageTitle = "Technology & AI Articles | Q2 Technologies";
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
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/script.js"
  },
];

export default function PageNewsDetails() {
  const pathSegments = window.location.pathname.split("/").filter(Boolean);
  const articleSlug = pathSegments[0] === "blog"
    ? pathSegments[1]
    : new URLSearchParams(window.location.search).get("article");
  const post = getBlogBySlug(articleSlug) || blogPosts[0];
  const postIndex = blogPosts.findIndex((item) => item.slug === post.slug);
  const previousPost = blogPosts[(postIndex + blogPosts.length - 1) % blogPosts.length];
  const nextPost = blogPosts[(postIndex + 1) % blogPosts.length];
  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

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
                <li><a href={"/blogs"}>{"Blogs"}</a></li>
                <li>{post.category}</li>
              </ul>
              <h1 className={"title"}>{post.title}</h1>
            </div>
          </div>
        </section>
        <section className={"blog-details"}>
          <div className={"container"}>
            <div className={"row"}>
              <div className={"col-xl-8 col-lg-7"}>
                <article className={"blog-details__left"}>
                  <div className={"blog-details__img"}>
                    <img loading={"lazy"} decoding={"async"} src={post.image} alt={post.imageAlt} />
                    <div className={"blog-details__date"}>
                      <span className={"day"}>{"Q2"}</span>
                      <span className={"month"}>{"Guide"}</span>
                    </div>
                  </div>
                  <div className={"blog-details__content"}>
                    <ul className={"list-unstyled blog-details__meta"}>
                      <li>
                        <span>
                          <i className={"fas fa-user-circle"} aria-hidden={"true"}></i>
                          {" Q2 Technologies"}
                        </span>
                      </li>
                      <li>
                        <span>
                          <i className={"fas fa-book-open"} aria-hidden={"true"}></i>
                          {` ${post.category}`}
                        </span>
                      </li>
                    </ul>
                    <h2 className={"blog-details__title"}>{post.title}</h2>
                    <p className={"blog-details__text-2"}>{post.excerpt}</p>
                    {post.sections.map((section) => (
                      <section className={"blog-article-section"} key={section.heading}>
                        <h3 className={"blog-article-heading"}>{section.heading}</h3>
                        {section.paragraphs.map((paragraph) => (
                          <p className={"blog-details__text-2"} key={paragraph}>{paragraph}</p>
                        ))}
                      </section>
                    ))}
                  </div>
                  <div className={"blog-details__bottom"}>
                    <div className={"blog-details__tags"}>
                      <span>{"Topics"}</span>
                      {post.keywords.map((keyword) => (
                        <span className={"blog-keyword-tag"} key={keyword}>{keyword}</span>
                      ))}
                    </div>
                    <div className={"blog-details__social-list"}>
                      <a href={"https://www.linkedin.com/company/q2technologies"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"LinkedIn"}>
                        <i className={"fab fa-linkedin-in"}></i>
                      </a>
                      <a href={"https://www.instagram.com/q2_technologies/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Instagram"}>
                        <i className={"fab fa-instagram"}></i>
                      </a>
                      <a href={"https://www.youtube.com/@q2technologiesmohali"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"YouTube"}>
                        <i className={"fab fa-youtube"}></i>
                      </a>
                    </div>
                  </div>
                  <nav className={"nav-links"} aria-label={"More articles"}>
                    <div className={"prev"}>
                      <a href={getBlogHref(previousPost.slug)} rel={"prev"}>{previousPost.title}</a>
                    </div>
                    <div className={"next"}>
                      <a href={getBlogHref(nextPost.slug)} rel={"next"}>{nextPost.title}</a>
                    </div>
                  </nav>
                </article>
              </div>
              <aside className={"col-xl-4 col-lg-5"}>
                <div className={"sidebar"}>
                  <div className={"sidebar__single sidebar__post"}>
                    <h3 className={"sidebar__title"}>{"More Technology Insights"}</h3>
                    <ul className={"sidebar__post-list list-unstyled"}>
                      {relatedPosts.map((relatedPost) => (
                        <li key={relatedPost.slug}>
                          <div className={"sidebar__post-image"}>
                            <img loading={"lazy"} decoding={"async"} src={relatedPost.image} alt={relatedPost.imageAlt} />
                          </div>
                          <div className={"sidebar__post-content"}>
                            <h3>
                              <span className={"sidebar__post-content-meta"}>
                                <i className={"fas fa-user-circle"} aria-hidden={"true"}></i>
                                {" Q2 Technologies"}
                              </span>
                              <a href={getBlogHref(relatedPost.slug)}>{relatedPost.title}</a>
                            </h3>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={"sidebar__single sidebar__category"}>
                    <h3 className={"sidebar__title"}>{"Explore Topics"}</h3>
                    <ul className={"sidebar__category-list list-unstyled"}>
                      {Array.from(new Set(blogPosts.map((item) => item.category))).map((category) => (
                        <li key={category}>
                          <a href={"/blogs"}>
                            {category}
                            <span className={"icon-right-arrow"}></span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
