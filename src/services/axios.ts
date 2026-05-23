import axios from 'axios';
import refreshAccessToken from './refreshtokens';

import { logout } from '../Features/loginSlice';
import { useDispatch } from 'react-redux';


const api = axios.create({
    baseURL: 'http://localhost:3000/api',
    withCredentials: true, // Crucial for sending cookies (if using them for refresh tokens)
});

// Flag to prevent multiple simultaneous refresh token requests
let isRefreshing = false;
// Queue to hold requests that come in while token is refreshing
let failedQueue: { resolve: (value?: unknown) => void, reject: (reason?: any) => void }[] = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });

    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response, 
    async (error) => {


        const originalRequest = error.config;

        console.log("got the error")

        // Check if error is 401 (Unauthorized) and we haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {

            // If a refresh is already in progress, add this request to the queue
            if (isRefreshing) {
                console.log("already processing")
                return new Promise(function(resolve, reject) {
                    failedQueue.push({ resolve, reject });
                }).then(() => {
                    console.log("retrying it");

                    return api(originalRequest);
                }).catch(err => {
                    console.log("rejecting the promisse")
                    return Promise.reject(err);
                });
            }

            console.log("hello i tried")


            originalRequest._retry = true; // Mark to avoid infinite loops
            isRefreshing = true;


            try {
                // Attempt to refresh tokens using the dedicated service
                await refreshAccessToken();
                // Token refreshed successfully, process queued requests
                processQueue(null);
                // Retry the original request with the new session 
                return api(originalRequest);

            } catch (refreshError) {
                // If the Refresh Token itself is expired/invalid
                console.error("Session expired. Please login again.");

                window.location.href = '/';
                // Reject all queued requests
                processQueue(refreshError, null);

                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default api;

/**
 * CODE FLOW EXPLANATION:
 * 
 * 1. Initialization: An Axios instance 'api' is created with a base URL and 'withCredentials: true' to ensure cookies (like refresh tokens) are sent automatically.
 * 
 * 2. Interceptor Setup: A response interceptor is attached to catch any errors globally before they reach the calling component.
 * 
 * 3. 401 Unauthorized Detection: When a request fails with a 401 status code, it indicates the Access Token has likely expired.
 * 
 * 4. Concurrency Handling (isRefreshing): If multiple requests fail at once, 'isRefreshing' ensures only one call is made to the '/refreshToken' endpoint.
 * 
 * 5. Request Queuing (failedQueue): While the token is being refreshed, other incoming requests are "paused" by returning a new Promise and storing their 'resolve/reject' functions in a queue.
 * 
 * 6. Token Refresh Attempt: The 'refreshAccessToken()' service is called. 
 *    - If successful: 'processQueue' is called with no error, resolving all paused promises. The original failed request is then retried using 'api(originalRequest)'.
 *    - If failed: (e.g., Refresh Token also expired), 'processQueue' rejects all pending requests, the user is redirected to '/login', and the session is effectively ended.
 * 
 * 7. Infinite Loop Prevention: 'originalRequest._retry = true' ensures that if the retry itself returns a 401, the interceptor doesn't try to refresh again indefinitely.
 * 
 * 8. Cleanup: The 'finally' block resets 'isRefreshing' to false, allowing future refresh cycles if needed.
 */
