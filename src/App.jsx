import { useEffect, useState } from 'react';
import './App.css';
import { cleanPathname, navigateTo } from './navigation.js';
import { updatePageMetadata } from './seoMetadata.js';
import { getBlogBySlug } from './blogPosts.js';

const legacyPages = import.meta.glob('./legacy/*.jsx');

function getCurrentRoute() {
  return {
    pathname: cleanPathname(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  };
}

function getPageLoader(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 1) {
    if (segments.length === 2 && segments[0] === 'blog' && getBlogBySlug(segments[1])) {
      return legacyPages['./legacy/news-details.jsx'];
    }
    return legacyPages['./legacy/page-404.jsx'];
  }

  const slug = segments[0] || 'index';
  if (slug === 'blogs') return legacyPages['./legacy/news-grid.jsx'];
  return legacyPages[`./legacy/${slug}.jsx`]
    ?? legacyPages[`./legacy/page-${slug}.jsx`]
    ?? legacyPages['./legacy/page-404.jsx'];
}

function loadScript(script) {
  return new Promise((resolve, reject) => {
    const element = document.createElement('script');
    element.dataset.legacyPageScript = 'true';
    if (script.src) {
      element.async = false;
      element.src = new URL(script.src, window.location.origin).href;
      element.onload = resolve;
      element.onerror = () => reject(new Error(`Unable to load ${script.src}`));
    } else {
      element.textContent = script.code;
      resolve();
    }
    document.body.appendChild(element);
  });
}

function orderedScripts(pageScripts) {
  const scripts = [...pageScripts];
  const animationScriptIndex = scripts.findIndex((script) => script.src?.includes('slick-animation'));
  const slickScriptIndex = scripts.findIndex((script) => script.src?.endsWith('/slick.min.js'));
  if (animationScriptIndex > slickScriptIndex && slickScriptIndex !== -1) {
    scripts.splice(slickScriptIndex, 0, scripts.splice(animationScriptIndex, 1)[0]);
  }
  return scripts;
}

export default function App() {
  const [route, setRoute] = useState(getCurrentRoute);
  const [page, setPage] = useState(null);
  const [pageLoadError, setPageLoadError] = useState('');
  const [scriptError, setScriptError] = useState('');
  const routeKey = `${route.pathname}${route.search}`;

  useEffect(() => {
    function syncRoute() {
      const nextRoute = getCurrentRoute();
      if (nextRoute.pathname !== window.location.pathname) {
        window.history.replaceState(
          null,
          '',
          `${nextRoute.pathname}${nextRoute.search}${nextRoute.hash}`,
        );
      }
      setRoute((currentRoute) => (
        currentRoute.pathname === nextRoute.pathname
          && currentRoute.search === nextRoute.search
          && currentRoute.hash === nextRoute.hash
          ? currentRoute
          : nextRoute
      ));
    }

    function handleLinkClick(event) {
      if (event.defaultPrevented
        || event.button !== 0
        || event.metaKey
        || event.ctrlKey
        || event.shiftKey
        || event.altKey) return;

      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest('a[href]');
      if (!anchor
        || (anchor.target && anchor.target !== '_self')
        || anchor.hasAttribute('download')
        || anchor.relList.contains('external')) return;

      const url = new URL(anchor.href, window.location.href);
      if ((url.protocol !== 'http:' && url.protocol !== 'https:')
        || url.origin !== window.location.origin
        || (/\.[^/]+$/.test(url.pathname) && !/\.html?$/i.test(url.pathname))) return;

      const samePathAndSearch = cleanPathname(url.pathname) === route.pathname
        && url.search === route.search;
      if (samePathAndSearch && url.hash) return;

      event.preventDefault();
      navigateTo(url.href);
    }

    window.addEventListener('popstate', syncRoute);
    document.addEventListener('click', handleLinkClick);
    syncRoute();
    return () => {
      window.removeEventListener('popstate', syncRoute);
      document.removeEventListener('click', handleLinkClick);
    };
  }, [route.pathname, route.search]);

  useEffect(() => {
    let active = true;
    setPageLoadError('');
    setScriptError('');

    const loadPage = getPageLoader(route.pathname);
    if (!loadPage) {
      setPageLoadError(`No page component is available for ${window.location.pathname}`);
      return () => {
        active = false;
      };
    }

    loadPage()
      .then((pageModule) => {
        if (active) setPage({ module: pageModule, routeKey });
      })
      .catch((error) => {
        if (active) setPageLoadError(`Unable to load page: ${error.message}`);
      });

    return () => {
      active = false;
    };
  }, [routeKey]);

  useEffect(() => {
    if (!page || page.routeKey !== routeKey) return undefined;
    const pageModule = page.module;
    updatePageMetadata(route.pathname, route.search, pageModule);
    document.documentElement.dir = pageModule.pageDirection || 'ltr';
    document.documentElement.className = pageModule.htmlClassName || '';
    document.body.className = pageModule.bodyClassName || '';
    setScriptError('');

    const stylesheetElements = pageModule.pageStylesheets
      .filter((href) => !href.includes('bootstrap.min.css')
        && !href.includes('slick.css')
        && !href.includes('slick-theme.css')
        && !href.endsWith('style.css'))
      .map((href) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = new URL(href, window.location.origin).href;
        link.dataset.legacyPageStyle = 'true';
        document.head.appendChild(link);
        return link;
      });

    let active = true;
    async function initializePageScripts() {
      const scripts = orderedScripts(pageModule.pageScripts);
      const externalScripts = scripts.filter((script) => script.src);
      const inlineScripts = scripts.filter((script) => !script.src);
      const results = await Promise.allSettled(
        externalScripts.map((script) => loadScript(script)),
      );
      const failures = results
        .filter((result) => result.status === 'rejected')
        .map((result) => result.reason.message);

      for (const script of inlineScripts) {
        if (!active) return;
        try {
          await loadScript(script);
        } catch (error) {
          failures.push(error.message);
        }
      }
      if (!active) return;
      window.dispatchEvent(new Event('load'));
      if (failures.length) setScriptError(failures.join('; '));
    }
    initializePageScripts();
    const scrollFrame = route.hash
      ? window.requestAnimationFrame(() => {
        const id = decodeURIComponent(route.hash.slice(1));
        document.getElementById(id)?.scrollIntoView();
      })
      : null;

    return () => {
      active = false;
      if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
      stylesheetElements.forEach((element) => element.remove());
      document.querySelectorAll('[data-legacy-page-script]').forEach((element) => element.remove());
    };
  }, [page, routeKey]);

  if (pageLoadError) {
    return <main className="legacy-load-error" role="alert">{pageLoadError}</main>;
  }
  if (!page) return null;

  const PageComponent = page.module.default;
  return (
    <>
      {scriptError && (
        <div className="legacy-load-error" role="alert">
          Some page interactions could not be initialized: {scriptError}
        </div>
      )}
      <div className="legacy-page"><PageComponent /></div>
    </>
  );
}
