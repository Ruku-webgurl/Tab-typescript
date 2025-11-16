import { useState } from "react";
import { FaHome, FaInfoCircle, FaPhone } from "react-icons/fa";
import { GoProjectSymlink } from "react-icons/go";
import { SiCoursera } from "react-icons/si";
import Card from "./Card";
import About from "./About";
import Contact from "./Contact";
const tabs = [
    {
        id: "home",
        icon: <FaHome className="w-5 h-5" />,
        label: "Home",
        content: (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Card
                        key={index}
                        title="Amazing Card"
                        description="This is a cool-looking card component using React and Tailwind CSS."
                        image="https://placeholdit.com/400x300/dddddd/999999"
                        link={`https://example.com/item/${index}`}
                    />
                ))}
            </div>
        ),
    },
    {
        id: "about",
        icon: <FaInfoCircle className="w-5 h-5" />,
        label: "About",
        content: <About />
    },
    {
        id: "projects",
        icon: <GoProjectSymlink className="w-5 h-5" />,
        label: "Projects",
        content: (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Card
                        key={index}
                        title="Amazing Card"
                        description="This is a cool-looking card component using React and Tailwind CSS."
                        image="https://placeholdit.com/400x300/dddddd/999999"
                        link={`https://example.com/project/${index}`}
                    />
                ))}
            </div>
        ),
    },
    {
        id: "courses",
        icon: <SiCoursera className="w-5 h-5" />,
        label: "Courses",
        content: (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Card
                        key={index}
                        title="Amazing Card"
                        description="This is a cool-looking card component using React and Tailwind CSS."
                        image="https://placeholdit.com/400x300/dddddd/999999"
                        link={`https://example.com/course/${index}`}
                    />
                ))}
            </div>
        ),
    },
    {
        id: "contact",
        icon: <FaPhone className="w-5 h-5" />,
        label: "Contact",
        content: <Contact />,
    },
];

const Tabs = () => {
    const [activeTab, setActiveTab] = useState(tabs[0].id)
    return <div className="p-4 mt-12 sm:p-6">
        <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors
              ${activeTab === tab.id
                            ? "border-b-2 border-white text-white"
                            : "text-gray-400 hover:text-gray-200"
                        }`}
                >
                    {tab.icon}
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.label[0]}</span>
                </button>
            ))}
        </div>
        <div className="mt-4 p-4 rounded-lg">
            {tabs.find((tab) => tab.id === activeTab)?.content}
        </div>
    </div>

}

export default Tabs