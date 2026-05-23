import { type FC } from "react";
import { Outlet } from "react-router";
import Navbar from "./navbar";

const Dashboard: FC = () => {
  return (
    <div className="min-h-screen border ">
      <nav className="sticky top-5 z-100 ">
        <Navbar/>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
