import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface UserState {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dob: string
  gender: string
}

const initialState: UserState = {
  id: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dob: "",
  gender: "",
}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.id = ""
      state.firstName = ""
      state.lastName = ""
      state.email = ""
      state.phone = ""
      state.dob = ""
      state.gender = ""
    },

    addUser: (state, action: PayloadAction<UserState>) => {
      state.id = action.payload.id
      state.firstName = action.payload.firstName
      state.lastName = action.payload.lastName
      state.email = action.payload.email
      state.phone = action.payload.phone
      state.dob = action.payload.dob
      state.gender = action.payload.gender
    },
  },
})

export const { addUser, logout } = userSlice.actions

export default userSlice.reducer
