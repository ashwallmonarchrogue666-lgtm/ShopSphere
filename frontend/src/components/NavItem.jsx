import { NavLink } from "react-router-dom";

export default function NavItem({ to, icon: Icon, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300
        ${
          isActive
            ? "bg-blue-50 text-blue-600 font-semibold"
            : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
        }`
      }
    >
      <Icon size={18} />
      <span>{children}</span>
    </NavLink>
  );
}