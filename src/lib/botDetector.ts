/**
 * Utility to identify search engine bots and automated crawlers (Googlebot, Bingbot, Lighthouse, etc.)
 * Used to optimize network requests, bypass persistent WebSocket/long-polling streaming listeners,
 * and provide clean one-shot data fetches that do not trigger GSC aborted-channel notices.
 */

export const isSearchBotOrCrawler = (): boolean => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const userAgent = (navigator.userAgent || '').toLowerCase();
  
  // Known search engine spiders, social unfurlers, performance audit bots, and headless renderers
  const botPatterns = [
    'googlebot',
    'google-inspectiontool',
    'mediapartners-google',
    'apis-google',
    'adsbot-google',
    'feedfetcher-google',
    'bingbot',
    'bingpreview',
    'msnbot',
    'slurp',
    'duckduckbot',
    'baiduspider',
    'yandexbot',
    'sogou',
    'exabot',
    'facebot',
    'facebookexternalhit',
    'ia_archiver',
    'twitterbot',
    'linkedinbot',
    'pinterestbot',
    'slackbot',
    'telegrambot',
    'applebot',
    'chrome-lighthouse',
    'lighthouse',
    'headlesschrome',
    'phantomjs',
    'prerender',
    'spider',
    'crawler',
    'bot'
  ];

  const matchesUA = botPatterns.some((pattern) => userAgent.includes(pattern));
  
  // Detect headless chrome rendering environments often used by search indexers
  const isHeadless = 
    Boolean((window as unknown as { _phantom?: boolean })._phantom) ||
    Boolean((window as unknown as { __nightmare?: boolean }).__nightmare) ||
    Boolean((navigator as unknown as { webdriver?: boolean }).webdriver);

  return matchesUA || isHeadless;
};
