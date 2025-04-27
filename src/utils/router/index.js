import { ROUTER } from "app_constants";

export function getTabUrl(tabId) {
  return ROUTER.TABS_URLS[tabId] || "";
}

export function getPageUrl(tabId, pageId) {
  return getTabUrl(tabId) + ROUTER.PAGES_URLS[pageId];
}
