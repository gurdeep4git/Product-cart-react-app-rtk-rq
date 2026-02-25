import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  customer: {
    name: "John",
    email: "john@email.com",
    phoneNumber: "65857485",
  },
  address: {
    street: "Adams Street",
    landmark:"test",
    city: "New Jersry",
    state: "United States of Uganda",
    zip: "1458789",
  },
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    saveCustomerInformation(state, action) {
      state.customer = action.payload.customer;
      state.address = action.payload.address;
    },
  },
});

export const { saveCustomerInformation } = checkoutSlice.actions;
export default checkoutSlice.reducer;
