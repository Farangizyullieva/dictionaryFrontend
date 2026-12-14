import { NavLink } from "react-router";

interface INavbarLink {
  to: string;
  children: string;
}

export default function NavbarLink({ to, children }: INavbarLink) {
  return (
    <NavLink
      to={to} className={({ isActive }) =>`h-16 flex items-center border-b-2 transition 
      ${isActive ? "border-[#5045e9] text-[#5045e9] font-semibold": "border-transparent text-gray-600 hover:text-[#5045e9]" }`
    }>
        {children}
    </NavLink>
  );
}