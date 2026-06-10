import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface savingSummaryState {
  totalSaving: string;
  totalAmount: string;
  totalGoalAmount: string;
  totalPages: string;
}

const initialState: savingSummaryState = {
  totalSaving: "0",
  totalAmount: "0",
  totalGoalAmount: "0",
  totalPages: "0",
};

const savingSummarySlice = createSlice({
  name: "savingSummary",
  initialState,

  reducers: {
    setSavingSummary: (state, action: PayloadAction<savingSummaryState>) => {
      state.totalAmount = action.payload.totalAmount;
      state.totalSaving = action.payload.totalSaving;
      state.totalPages = action.payload.totalPages;
      state.totalGoalAmount = action.payload.totalGoalAmount;
    },
  },
});

export const { setSavingSummary } = savingSummarySlice.actions;
export default savingSummarySlice.reducer;
