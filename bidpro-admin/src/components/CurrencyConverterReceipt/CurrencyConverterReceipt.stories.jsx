import React from "react";
import { CurrencyConverterReceipt } from "./CurrencyConverterReceipt";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router-dom";
import currencyReducer from "../../redux/currencySlice";

// Helper function to create a mock store with conversions
const createMockStore = (conversions = []) => {
  return configureStore({
    reducer: {
      currency: currencyReducer,
    },
    preloadedState: {
      currency: {
        conversions: conversions,
      },
    },
  });
};

export default {
  title: "Components/CurrencyConverterReceipt",
  component: CurrencyConverterReceipt,
  parameters: {
    layout: "fullscreen",
  },
};


// Story with cash payment Euro conversion
export const Default = {
  render: () => {
    const store = createMockStore([
      {
        nameFirst: "Tom",
        nameLast: "Jones",
        bank: "BANK OF AMERICA",
        routing: "N/A",
        amount: "500.00",
        paymentMethod: "cash",
        convertedAmount: "425.00",
        symbol: "€",
        calculation: "$500.00 converted to €425.00",
        timestamp: "10/28/2025, 4:08:17 PM",
      },
    ]);
    return (
      <Provider store={store}>
        <BrowserRouter>
          <CurrencyConverterReceipt />
        </BrowserRouter>
      </Provider>
    );
  },
};
