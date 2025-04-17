import { createSlice } from "@reduxjs/toolkit";

import { writeNewWorkoutData } from "utils/filesystem";

import * as c from "./constants";

const initialState = {};

const slice = createSlice({
  name: c.SCOPE,
  initialState,
  reducers: {
    updateNewWorkoutState(state, { payload }) {
      const newState = {
        ...state,
        ...payload
      };

      writeNewWorkoutData(newState);

      return newState;
    },
    setNewWorkoutState(state, { payload }) {
      const newState = {
        ...payload
      };

      writeNewWorkoutData(newState);

      return newState;
    }
  }
});

export default slice;
