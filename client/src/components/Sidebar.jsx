
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Mail,
  FileText,
  MessageCircle,
  History,
  Sparkles
} from "lucide-react";

const links = [
  { path: "/", name: "Dashboard", icon: LayoutDashboard },
  { path: "/email", name: "Email Generator", icon: Mail },
  { path: "/content", name: "Content Generator", icon: FileText },
  { path: "/chat", name: "AI Chatbot", icon: MessageCircle },
  { path: "/history", name: "History", icon: History }
];

export default function Sidebar() {
  return (
    <aside className="w-full bg-white border-b p-4 md:w-64 md:min-h-screen md:border-r">

      <h1 className="text-xl font-bold text-indigo-600 mb-6 flex gap-2">
        <Sparkles />
        WriteWise AI
      </h1>

      <nav className="flex flex-row gap-2 overflow-x-auto md:flex-col">

        {links.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl whitespace-nowrap
                ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}

      </nav>

    </aside>
  );
}
