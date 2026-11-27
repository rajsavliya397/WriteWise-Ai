
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen md:flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-5 md:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
}
