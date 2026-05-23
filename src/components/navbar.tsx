import { type FC, useState } from "react";

import { NavLink, useNavigate } from "react-router";

// import { useSelector } from "react-redux";
import { logout } from "../Features/loginSlice";
import { useDispatch } from "react-redux";

import logoutUser from "../services/logoutUser";

const Navbar: FC = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState<string | null>(null);

  // const {isAuthenticated} = useSelector((state: any) => state.auth);

  const handleLogout = async () => {
    try {
      await logoutUser();
      dispatch(logout());
      navigate("/", { replace: true });
    } catch (err:any) {

      console.error("Error:", err?.response?.data?.message || "Error occurred");
      setError(err?.response?.data?.message || "Error occurred");  

      console.error(err);

      setTimeout( () => {
        setError(null);
      }, 2000);
    }
  };

  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
      isActive
        ? "bg-black text-white shadow-md scale-105"
        : "text-gray-500 hover:text-black hover:bg-gray-100/80"
    }`;

  return (
    <>
      <header className="flex justify-center w-full px-4 mb-8">
        <nav className="flex items-center gap-1 p-1.5 bg-white/70 backdrop-blur-lg border border-gray-200/80 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <NavLink to="/dashboard/allTodo" className={navLinkStyle}>
            All Todo
          </NavLink>
          <NavLink to="/dashboard/todo" className={navLinkStyle}>
            Todo
          </NavLink>
          <NavLink to="/dashboard/profile" className={navLinkStyle}>
            Profile
          </NavLink>          
          <div className="w-[1px] h-6 bg-gray-300 mx-2"></div>
          
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-semibold text-gray-500 rounded-full transition-all duration-300 hover:text-white hover:bg-black hover:shadow-md cursor-pointer"
          >
            Logout
          </button>
        </nav>
      </header>

      {error && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[60] animate-bounce">
          <div className="bg-white border border-gray-200 text-gray-800 px-5 py-3 rounded-full shadow-xl flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <span className="font-semibold">{error}</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
