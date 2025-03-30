import { createSlice } from "@reduxjs/toolkit";

import * as c from "./constants";

const initialState = {
  [c.CURRENT_TAB_ID]: "",
  [c.CURRENT_PAGE_ID]: ""
};

const slice = createSlice({
  name: c.SCOPE,
  initialState,
  reducers: {
    setCurrentTabId(state, { payload }) {
      state[c.CURRENT_TAB_ID] = payload;
    },
    setCurrentPageId(state, { payload }) {
      state[c.CURRENT_PAGE_ID] = payload;
    }
  }
});

export default slice;
