import React from "react";
import { NavLink, Outlet } from "react-router";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

const Home: React.FC = () => {

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <main className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12  flex flex-col items-center gap-10">
        <div className=" md:block space-y-6 w-full">
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Why choose our Todo App?
            </h2>
            <ul className="space-y-4">
              {[
                "Real-time task synchronization",
                "Clean and intuitive user interface",
                "Organize with categories and priorities",
                "Access your tasks from any device",
              ].map((feature, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <svg
                    className="w-5 h-5 mr-3 text-gray-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div  className="w-full">

           <nav className="flex gap-x-5 mb-5">
             <NavLink 
               to={"/login"} 
               className={({ isActive }) => 
                 `px-4 py-2 rounded cursor-pointer font-semibold transition-colors ${isActive ? "bg-gray-900 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`
               }
             > Login </NavLink>
             <NavLink 
               to={"/signup"} 
               className={({ isActive }) => 
                 `px-4 py-2 rounded cursor-pointer font-semibold transition-colors ${isActive ? "bg-gray-900 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`
               }
             > Signup </NavLink>
            </nav>   
         
          <div
            id="authUser"
            className=""
          >
            <Outlet />
          </div>
        </div>
      </main>      
    </div>
  );
};

export default Home;
