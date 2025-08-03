import { createSlice } from "@reduxjs/toolkit";

import * as c from "./constants";

const initialState = {
  [c.IS_GLOBAL_SCREEN_LOCKED]: false
};

const slice = createSlice({
  name: c.SCOPE,
  initialState,
  reducers: {
    setIsGlobalScreenLocked: (state, action) => {
      state[c.IS_GLOBAL_SCREEN_LOCKED] = action.payload;
    }
  }
});

export default slice;
