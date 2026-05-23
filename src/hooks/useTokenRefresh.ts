import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { loginSuccess, logout } from "../Features/loginSlice"
import refreshAccessToken from "../services/refreshtokens"
import { useNavigate } from "react-router"
import getUser from "../services/getUser"



const useTokenRefresh = () => {

    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const tokenRefresh = async () => {
            try {
                setLoading(true);
                const res = await refreshAccessToken();               
                dispatch(loginSuccess({ user: null }));

            } catch (err) {
                console.error(err);
                dispatch(logout());
                navigate("/", { replace: true });
            }finally{
                setLoading(false);
            }
        }
        tokenRefresh();
        
    }, []);

    return loading;

}


export default useTokenRefresh;