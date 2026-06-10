import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface expenseSummaryState {
  totalExpense: string
  totalAmount: string
  totalPages: string
}

const initialState: expenseSummaryState = {
  totalExpense: "0",
  totalAmount: "0",
  totalPages: "0",
}

const expenseSummarySlice = createSlice({
  name: "expenseSummary",
  initialState,

  reducers: {
    setExpenseSummary: (state, action: PayloadAction<expenseSummaryState>) => {
      state.totalAmount = action.payload.totalAmount
      state.totalExpense = action.payload.totalExpense
      state.totalPages = action.payload.totalPages
    },
  },
})

export const { setExpenseSummary } = expenseSummarySlice.actions
export default expenseSummarySlice.reducer
