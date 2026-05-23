import api from "./axios";


/**
 * AUTHENTICATION HANDLING STRATEGY:
 * 
 * 1. Where to handle state? 
 *    - You should handle the Redux state in the COMPONENT (or via Redux Thunks), NOT inside this API service file.
 *    - This file should remain a "Pure Service": it just makes the network request and returns data.
 * 
 * 2. Why?
 *    - Separation of Concerns: This service doesn't need to know about your UI state management.
 *    - Reusability: You might want to use this login function in a place where you don't want to trigger Redux.
 * 
 * 3. Recommended Flow:
 *    - Component calls `dispatch(loginStart())`.
 *    - Component calls this `login()` service.
 *    - On success: `dispatch(loginSuccess(response.data))`.
 *    - On failure: `dispatch(loginFailure(error.message))`.
 * 
 * 4. Alternative: Use `createAsyncThunk` in your `loginSlice.ts` to encapsulate this logic.
 */

interface User {
    email: string;
    password: string;
}

const login = async ({email, password}: User) => {
    const res = await api.post("http://localhost:3000/api/user/auth/login", {email, password}, {
        withCredentials: true
    })
    return res.data;
}

export default login;
