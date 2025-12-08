import React from "react";
import { CurrencyConverterRow } from "./CurrencyConverterRow";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import currencyReducer from "../../redux/currencySlice";

// Mock store for Redux
const mockStore = configureStore({
  reducer: {
    currency: currencyReducer,
  },
});

export default {
  title: "Components/CurrencyConverterRow",
  component: CurrencyConverterRow,
  decorators: [
    (Story) => (
      <Provider store={mockStore}>
        <div className="container-fluid">
          <Story />
        </div>
      </Provider>
    ),
  ],
};

const Template = (args) => <CurrencyConverterRow {...args} />;

// Empty conversion
export const Empty = Template.bind({});
Empty.args = {
  conversion: {},
  index: 0,
};

// Cash payment conversion
export const CashPayment = Template.bind({});
CashPayment.args = {
  conversion: {
    nameFirst: "Tom",
    nameLast: "Jones",
    bank: "BANK OF AMERICA",
    routing: "N/A",
    amount: "2000.00",
    paymentMethod: "cash",
    convertedAmount: "295800.00",
    symbol: "¥",
    calculation: "¥295800.00",
    timestamp: "10/28/2025, 2:57:00 PM",
  },
  index: 0,
};

// Wire transfer with routing number
export const WireTransfer = Template.bind({});
WireTransfer.args = {
  conversion: {
    nameFirst: "Billy",
    nameLast: "Bob",
    bank: "CHASE",
    routing: "999999999",
    amount: "500.00",
    paymentMethod: "wire",
    convertedAmount: "347.80",
    symbol: "£",
    calculation: "£347.80",
    timestamp: "10/28/2025, 3:16:52 PM",
  },
  index: 1,
};


