// Performance optimization utilities

/**
 * Debounce function to limit the rate at which a function can fire
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Staggered data polling intervals for different data types
 */
export const POLLING_INTERVALS = {
  injuries: 60000,    // 60 seconds
  odds: 30000,        // 30 seconds  
  news: 120000,       // 2 minutes
  predictions: 30000, // 30 seconds for Gold tier
  silverPredictions: 300000, // 5 minutes for Silver tier
} as const;

/**
 * Cache control headers for static assets
 */
export const CACHE_HEADERS = {
  images: 'public, max-age=31536000', // 1 year
  fonts: 'public, max-age=31536000',  // 1 year
  css: 'public, max-age=86400',       // 1 day
  js: 'public, max-age=3600',         // 1 hour
} as const;

/**
 * Lazy load images with intersection observer
 */
export function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-lazy]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        img.src = img.dataset.lazy || '';
        img.removeAttribute('data-lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

/**
 * Defer non-critical scripts
 */
export function deferScripts() {
  const scripts = document.querySelectorAll('script[data-defer]');
  
  scripts.forEach(script => {
    const newScript = document.createElement('script');
    newScript.src = (script as HTMLScriptElement).src;
    newScript.defer = true;
    document.body.appendChild(newScript);
    script.remove();
  });
}