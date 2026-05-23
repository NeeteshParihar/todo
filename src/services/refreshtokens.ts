import axios from "axios";

const refreshAccessToken = async () =>{
    const res = await axios.post("http://localhost:3000/api/user/auth/refreshToken", {}, {
        withCredentials: true
    })
    return res;
}

export default refreshAccessToken;