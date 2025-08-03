import { configureStore } from "@reduxjs/toolkit";

import * as globalScreenLock from "./globalScreenLock";
import * as newWorkout from "./newWorkout";
import * as router from "./router";

const reduxCategories = { globalScreenLock, newWorkout, router };

const actions = {},
  reducers = {},
  selectors = {};

Object.keys(reduxCategories).forEach(key => {
  actions[key] = reduxCategories[key].slice.actions;
  reducers[key] = reduxCategories[key].slice.reducer;
  selectors[key] = reduxCategories[key].selectors;
});

const store = configureStore({
  reducer: {
    ...reducers
  }
});

export default store;
export { actions, selectors };
