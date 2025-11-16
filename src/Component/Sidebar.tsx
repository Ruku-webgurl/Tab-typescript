import { useState } from "react";
import {
    FaHome,
    FaSearch,
    FaUser,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";

interface NavItem {
    icon: React.ReactNode;
    label: string;
}

const topItems: NavItem[] = [
    { icon: <FaHome size={20} />, label: "Home" },
    { icon: <FaUser size={20} />, label: "Profile" },
    { icon: <FaSearch size={20} />, label: "Search" },
];

const bottomItems: NavItem[] = [
    { icon: <IoMdSettings size={20} />, label: "Settings" },
    { icon: <FaUser size={20} />, label: "Account" },
];

const Sidebar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [hovered, setHovered] = useState(false);

    const closeMobile = () => setMobileOpen(false);

    return (
        <>
            {/* Mobile Hamburger */}
            <button
                onClick={() => setMobileOpen((s) => !s)}
                className="fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-md sm:hidden"
                aria-label="Toggle menu"
            >
                {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 sm:hidden"
                    onClick={closeMobile}
                />
            )}

            {/* Sidebar */}
            <aside
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className={`
          fixed top-0 left-0 h-screen bg-[#1A1C1E] text-white
          transition-all duration-300 z-50
          /* mobile */
          ${mobileOpen ? "translate-x-0 w-56" : "-translate-x-full"}
          /* desktop */
          sm:translate-x-0
          ${hovered ? "sm:w-56" : "sm:w-20"}
        `}
            >
                <nav className="flex flex-col justify-between h-full p-4">
                    {/* Top Items */}
                    <ul className="space-y-2">
                        {topItems.map((item) => (
                            <li key={item.label}>
                                <a
                                    href="#"
                                    onClick={closeMobile}
                                    className={`
                    flex items-center gap-3 px-3 py-2 rounded-md
                    transition-colors hover:bg-gray-700
                    ${mobileOpen || hovered ? "justify-start" : "justify-center"}
                  `}
                                >
                                    <span className="shrink-0">{item.icon}</span>
                                    <span
                                        className={`
                      whitespace-nowrap overflow-hidden transition-opacity
                      ${mobileOpen || hovered ? "opacity-100" : "opacity-0 w-0"}
                    `}
                                    >
                                        {item.label}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Bottom Items */}
                    <ul className="space-y-2">
                        {bottomItems.map((item) => (
                            <li key={item.label}>
                                <a
                                    href="#"
                                    onClick={closeMobile}
                                    className={`
                    flex items-center gap-3 px-3 py-2 rounded-md
                    transition-colors hover:bg-gray-700
                    ${mobileOpen || hovered ? "justify-start" : "justify-center"}
                  `}
                                >
                                    <span className="shrink-0">{item.icon}</span>
                                    <span
                                        className={`
                      whitespace-nowrap overflow-hidden transition-opacity
                      ${mobileOpen || hovered ? "opacity-100" : "opacity-0 w-0"}
                    `}
                                    >
                                        {item.label}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;