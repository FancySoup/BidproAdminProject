import { configureStore } from "@reduxjs/toolkit";
import currencyReducer from "./currencySlice";
import bidTypeReducer from "./bidTypeSlice";

export const store = configureStore({
  reducer: {
    currency: currencyReducer,
    bidTypes: bidTypeReducer,
  },
});

export default store;