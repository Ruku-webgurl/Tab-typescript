import { useState } from "react"
import { FaHome, FaSearch, FaUser, FaBars, FaTimes } from "react-icons/fa"
import { IoMdSettings } from "react-icons/io"

const Sidebar = () => {
    const [open, setOpen] = useState(false)

    return (
        <>
            {/* hamburger visible on small screens */}
            <button
                onClick={() => setOpen((s) => !s)}
                className="sm:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-md"
                aria-label="Toggle sidebar"
            >
                {open ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>

            <aside className={`sidebar fixed top-0 left-0 h-screen w-20 bg-[#1A1C1E] text-white transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full sm:translate-x-0'}`}>
                <ul className="p-4 flex flex-col justify-between items-center h-full">
                    <div className="top">
                        <li className="mb-2">
                            <div className="flex items-center">
                                <FaHome className="mr-2 mb-3" size={18} />
                            </div>
                        </li>

                        <li className="mb-2">
                            <div className="flex items-center">
                                <FaUser className="mr-2 mb-3" size={18} />
                            </div>
                        </li>
                        <li className="mb-2">
                            <div className="flex items-center">
                                <FaSearch className="mr-2 mb-3" size={18} />
                            </div>
                        </li>
                    </div>
                    <div className="bottom">
                        <li>
                            <IoMdSettings size={18} />
                            <FaUser className="mt-5" size={18} />
                        </li>
                    </div>
                </ul>
            </aside>
        </>
    );
}

export default Sidebar