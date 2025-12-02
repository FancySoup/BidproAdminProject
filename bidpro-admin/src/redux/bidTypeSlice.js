import { createSlice } from "@reduxjs/toolkit";

initialState = {
  bidTypes: [
    {
      id: 1,
      airline: "AA",
      seat: "CAPTAIN",
      fleet: "73G",
      domicile: "SEA",
      status: "CURRENT",
      numOfBidPeriods: 3,
      lastImported: new Date().toString(),
    },
    {
      id: 2,
      airline: "AA",
      seat: "CAPTAIN",
      fleet: "73G",
      domicile: "GEG",
      status: "CURRENT",
      numOfBidPeriods: 2,
      lastImported: new Date().toString(),
    },
  ],
};

export const bidTypeSlice = createSlice({
  name: "bidTypes",
  initialState

});

export const selectBidTypes = (state) => state.bidTypes.bidTypes;

export default bidTypeSlice.reducer;
