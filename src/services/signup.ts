import api from "./axios";

/**
 * SIGNUP API SERVICE
 * 
 * Following the same strategy as login.ts:
 * - Pure service: only handles the network request.
 * - State management (Redux) should be handled in the component or a Thunk.
 */

interface SignupData {
    username: string;
    email: string;
    password: string;
}

const signup = async ({ username, email, password }: SignupData) => {
    const res = await api.post("http://localhost:3000/api/user/auth/signup", { username, email, password }, {
        withCredentials: true
    });
    return res.data;
};

export default signup;

