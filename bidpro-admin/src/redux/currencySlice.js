import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  conversions: [],
};

export const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    addConversion: (state, action) => {
      state.conversions.push(action.payload);
    },
    clearConversions: (state) => {
      state.conversions = [];
    },
  },
});

export const { addConversion, clearConversions } = currencySlice.actions;
export const selectConversions = (state) => state.currency.conversions;

export default currencySlice.reducer;
