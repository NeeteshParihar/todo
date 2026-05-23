import api from "./axios";

/**
 * Note on Retries:
 * Axios does not retry by default. To enable retries when internet is disconnected:
 * 1. You can use the 'axios-retry' npm package.
 * 2. You can check 'window.navigator.onLine' before making the request.
 * 3. You can catch the error and implement a custom loop.
 */

const logoutUser = async () => {
    try {
        const res = await api.post("http://localhost:3000/api/user/auth/logout", {}, {
            withCredentials: true
        });
        return res;
    } catch (error: any) {
        // If internet is disconnected, Axios throws an error where error.response is undefined
        if (!error.response) {
            console.error("Network Error: Please check your internet connection.");
            // This is where you would trigger a retry logic if desired
        }
        throw error;
    }
}

export default logoutUser;
