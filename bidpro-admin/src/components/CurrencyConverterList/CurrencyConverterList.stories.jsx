import React from "react";
import { CurrencyConverterList } from "./CurrencyConverterList";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import currencyReducer from "../../redux/currencySlice";

export default {
  title: "Components/CurrencyConverterList",
  component: CurrencyConverterList,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
};

const emptyStore = configureStore({
  reducer: {
    currency: currencyReducer,
  },
  preloadedState: {
    currency: {
      conversions: [],
    },
  },
});

const mockStore = configureStore({
  reducer: {
    currency: currencyReducer,
  },
  preloadedState: {
    currency: {
      conversions: [
        {
          nameFirst: "John",
          nameLast: "Doe",
          bank: "Chase Bank",
          routing: "123456789",
          amount: "1000.00",
          paymentMethod: "wire",
          convertedAmount: "799.00",
          symbol: "€",
          calculation: "€799.00",
          timestamp: "10/28/2025, 2:30:15 PM",
        },
        {
          nameFirst: "Jane",
          nameLast: "Smith",
          bank: "Bank of America",
          routing: "N/A",
          amount: "500.00",
          paymentMethod: "cash",
          convertedAmount: "425.00",
          symbol: "€",
          calculation: "€425.00",
          timestamp: "10/28/2025, 3:45:22 PM",
        },
        {
          nameFirst: "Robert",
          nameLast: "Johnson",
          bank: "Wells Fargo",
          routing: "N/A",
          amount: "2500.00",
          paymentMethod: "check",
          convertedAmount: "1850.00",
          symbol: "£",
          calculation: "£1850.00",
          timestamp: "10/28/2025, 4:12:08 PM",
        },
      ],
    },
  },
});

const Template = (args) => (
  <Provider store={args.store}>
    <CurrencyConverterList {...args} />
  </Provider>
);

export const Default = Template.bind({});
Default.args = {
  store: mockStore,
};

export const Empty = Template.bind({});
Empty.args = {
  store: emptyStore,
};

export const WithConversions = Template.bind({});
WithConversions.args = {
  store: mockStore,
};