import api from "./axios";

const getUser = async () => {
    const res = await api.get(`http://localhost:3000/api/user/profile`, {
        withCredentials: true
    });
    return res.data;
}

export default getUser;