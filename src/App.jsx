import { useEffect, useState } from 'react';
import './App.css';
import { updatePageMetadata } from './seoMetadata.js';

const legacyPages = import.meta.glob('./legacy/*.jsx');
const routeAliases = {
  '/index-4-singe': '/index-4-single',
  '/shop-details': '/shop-product-details',
};

function cleanPathname(pathname) {
  const cleanedPathname = pathname.replace(/\.html?$/i, '').replace(/\/+$/, '');
  const normalizedPathname = cleanedPathname === '/index' || !cleanedPathname ? '/' : cleanedPathname;
  const segments = normalizedPathname.split('/').filter(Boolean);
  const canonicalPathname = segments.length === 1 && segments[0].startsWith('page-')
    ? `/${segments[0].slice('page-'.length)}`
    : normalizedPathname;
  return routeAliases[canonicalPathname] ?? canonicalPathname;
}

function getPageLoader(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 1) return legacyPages['./legacy/page-404.jsx'];

  const slug = segments[0] || 'index';
  const filename = slug === 'index-4-single' ? 'index-4-singe' : slug;
  return legacyPages[`./legacy/${filename}.jsx`]
    ?? legacyPages[`./legacy/page-${filename}.jsx`]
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
  const [page, setPage] = useState(null);
  const [pageLoadError, setPageLoadError] = useState('');
  const [scriptError, setScriptError] = useState('');

  useEffect(() => {
    let active = true;
    const pathname = cleanPathname(window.location.pathname);
    if (pathname !== window.location.pathname) {
      window.history.replaceState(
        null,
        '',
        `${pathname}${window.location.search}${window.location.hash}`,
      );
    }
    const loadPage = getPageLoader(pathname);

    if (!loadPage) {
      setPageLoadError(`No page component is available for ${window.location.pathname}`);
      return () => {
        active = false;
      };
    }

    loadPage()
      .then((pageModule) => {
        if (active) setPage(pageModule);
      })
      .catch((error) => {
        if (active) setPageLoadError(`Unable to load page: ${error.message}`);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!page) return undefined;
    updatePageMetadata(window.location.pathname, window.location.search, page);
    document.documentElement.dir = page.pageDirection || 'ltr';
    document.documentElement.className = page.htmlClassName || '';
    document.body.className = page.bodyClassName || '';
    setScriptError('');

    const stylesheetElements = page.pageStylesheets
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
      const scripts = orderedScripts(page.pageScripts);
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

    return () => {
      active = false;
      stylesheetElements.forEach((element) => element.remove());
      document.querySelectorAll('[data-legacy-page-script]').forEach((element) => element.remove());
    };
  }, [page]);

  if (pageLoadError) {
    return <main className="legacy-load-error" role="alert">{pageLoadError}</main>;
  }
  if (!page) return null;

  const PageComponent = page.default;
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
