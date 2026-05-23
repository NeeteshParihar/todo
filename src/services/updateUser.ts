import api from "./axios";

export interface UpdateUserData {
  username: string;
  dob: string;
}

const updateUser = async (data: UpdateUserData) => {
  const res = await api.patch(`http://localhost:3000/api/user/`, data, {
    withCredentials: true,
  });
  return res.data;
};

export default updateUser;
