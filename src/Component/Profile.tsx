
import { useState, useEffect, useRef } from "react";
import { FaCamera } from "react-icons/fa";

import Tabs from "./Tab";
import NoWidow from "./NoWidow";

const Profile = () => {
    const [bannerUrl, setBannerUrl] = useState("https://placeholdit.com/1200x400/dddddd/999999");
    const [profileUrl, setProfileUrl] = useState("https://placehold.co/600x400/png");

    const [subscribed, setSubscribed] = useState(false);
    const [subCount, setSubCount] = useState(1000000);
    const bannerObjectRef = useRef<string | null>(null);
    const profileObjectRef = useRef<string | null>(null);

    const handleBannerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // revoke previous generated object URL if any
            if (bannerObjectRef.current) {
                URL.revokeObjectURL(bannerObjectRef.current);
            }
            const objUrl = URL.createObjectURL(file);
            bannerObjectRef.current = objUrl;
            setBannerUrl(objUrl);
        }
    };

    const handleProfileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (profileObjectRef.current) {
                URL.revokeObjectURL(profileObjectRef.current);
            }
            const objUrl = URL.createObjectURL(file);
            profileObjectRef.current = objUrl;
            setProfileUrl(objUrl);
        }
    };

    // cleanup object URLs on unmount
    useEffect(() => {
        return () => {
            if (bannerObjectRef.current) {
                URL.revokeObjectURL(bannerObjectRef.current);
            }
            if (profileObjectRef.current) {
                URL.revokeObjectURL(profileObjectRef.current);
            }
        };
    }, []);

    const toggleSubscribe = () => {
        if (subscribed) {
            setSubscribed(false);
            setSubCount((c) => Math.max(0, c - 1));
        } else {
            setSubscribed(true);
            setSubCount((c) => c + 1);
        }
    };

    return (
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* ---------- Banner ---------- */}
            <div className="relative">
                <img
                    src={bannerUrl}
                    alt="Banner"
                    className="w-full h-48 sm:h-64 lg:h-80 object-cover rounded-lg"
                />

                {/* Banner upload */}
                <label
                    htmlFor="banner-upload"
                    className="absolute top-2 right-2 bg-gray-800/80 text-white p-2 rounded-full hover:bg-gray-600 cursor-pointer"
                >
                    <FaCamera size={20} />
                </label>
                <input
                    type="file"
                    id="banner-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleBannerChange}
                />
            </div>

            {/* ---------- Avatar & Channel Info ---------- */}
            <div className="flex flex-col sm:flex-row sm:items-end -mt-12 sm:-mt-20 lg:-mt-24 gap-4 sm:gap-6">
                {/* Avatar */}
                <div className="relative shrink-0">
                    <img
                        src={profileUrl}
                        alt="Profile"
                        className="w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 object-cover rounded-full border-4 border-gray-900 shadow-xl"
                    />
                    <label
                        htmlFor="profile-upload"
                        className="absolute bottom-1 left-1 bg-gray-800/80 text-white p-1.5 rounded-full hover:bg-gray-600 cursor-pointer"
                    >
                        <FaCamera size={16} />
                    </label>
                    <input
                        type="file"
                        id="profile-upload"
                        accept="image/*"
                        className="hidden"
                        onChange={handleProfileChange}
                    />
                </div>

                {/* Channel details */}
                <div className="flex-1 pb-4 sm:pb-0">
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">
                        Spidey WebGurl
                    </h1>
                    <p className="text-sm text-gray-300  ">1M Views</p>
                    <NoWidow as="p" className="mt-1 text-sm sm:text-base text-gray-300">
                        This is Spidey-Webgurl channel — subscribe and share to learn more.
                    </NoWidow>

                    <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
                        <button
                            onClick={toggleSubscribe}
                            aria-pressed={subscribed}
                            className={`px-5 py-2 rounded-md font-semibold transition-colors ${subscribed
                                ? "bg-gray-300 text-black"
                                : "bg-red-600 text-white hover:bg-red-700"
                                }`}
                        >
                            {subscribed ? "Subscribed" : "Subscribe"}
                        </button>

                        <span className="text-sm text-gray-400">
                            {Intl.NumberFormat().format(subCount)} subscribers
                        </span>
                    </div>
                </div>
            </div>

            {/* ---------- Tabs ---------- */}
            <div className="mt-6 sm:mt-8">
                <Tabs />
            </div>
        </div>
    );
};

export default Profile;