import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    authenticated: false,
    data: null,
    testResult: null,
    jobInterest: null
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
            state.testResult = null
            state.jobInterest = null
        },
        userTestResult: (state, action) => {
            state.testResult = action.payload
        },
        userJobInterest: (state, action) => {
            state.jobInterest = action.payload
        },
        userAddTestResult: (state, action) => {
            state.data.test_results.push(action.payload)
        }
    }
})

export const { userAuthenticated, userLogOut, userTestResult, userJobInterest, userAddTestResult } = userSlice.actions

export default userSlice.reducer