import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    authenticated: false,
    data: null,
    testResult: null
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        userAuthenticated: (state, action) => {
            state.authenticated = true
            state.data = action.payload
        },
        userLogOut: (state) => {
            state.authenticated = false
            state.data = null
        },
        userTestResult: (state, action) => {
            state.testResult = action.payload
        }
    }
})

export const { userAuthenticated, userLogOut, userTestResult } = userSlice.actions

export default userSlice.reducer