import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface BudgetState {
  id: string
  amount: string
  currency: string
}

const initialState: BudgetState = {
  id: "",
  amount: "0",
  currency: "$",
}

const budgetSlice = createSlice({
  name: "budget",
  initialState,

  reducers: {
    setBudget: (state, action: PayloadAction<BudgetState>) => {
      state.amount = action.payload.amount
      state.currency = action.payload.currency
      state.id = action.payload.id
    },
  },
})

export const { setBudget } = budgetSlice.actions
export default budgetSlice.reducer
