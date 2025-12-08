import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  conversions: [],
};

export const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    // Add conversion: generate a stable unique id on the reducer side.
    addConversion: (state, action) => {
      state.conversions.push({
        id: Date.now(), // stable numeric id
        ...action.payload, // payload contains conversion fields (no id required from caller)
      });
    },


    deleteConversion: (state, action) => {
  const idToDelete = Number(action.payload); 
  state.conversions = state.conversions.filter(
    (conversion) => conversion.id !== idToDelete
  );
},

    clearConversions: (state) => {
      state.conversions = [];
    },
  },
});

export const { addConversion, deleteConversion, clearConversions } = currencySlice.actions;

// selector that components must use:
export const selectConversions = (state) => state.currency.conversions;

export default currencySlice.reducer;