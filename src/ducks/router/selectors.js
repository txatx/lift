import * as c from "./constants";

export const getCurrentTabId = state => state[c.SCOPE][c.CURRENT_TAB_ID];
export const getCurrentPageId = state => state[c.SCOPE][c.CURRENT_PAGE_ID];
