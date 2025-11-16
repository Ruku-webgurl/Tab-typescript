
import { useState } from "react";
import { FaCamera } from "react-icons/fa";

import Tabs from "./Tab";

const Profile = () => {
    const [bannerUrl, setBannerUrl] = useState("https://placeholdit.com/1200x400/dddddd/999999");
    const [profileUrl, setProfileUrl] = useState("https://placehold.co/600x400/png");

    const [subscribed, setSubscribed] = useState(false);
    const [subCount, setSubCount] = useState(1000000);

    const handleBannerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setBannerUrl(URL.createObjectURL(file));
        }
    };

    const handleProfileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setProfileUrl(URL.createObjectURL(file));
        }
    };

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
        <div className="relative w-[94%] ml-20 profile">
            {/* Banner */}
            <div className="relative">
                <img
                    src={bannerUrl}
                    alt="Banner"
                    className="w-full h-60 object-cover rounded-lg"
                />

                {/* Banner Upload Button */}
                <label
                    htmlFor="banner-upload"
                    className="absolute top-2 right-2 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600 cursor-pointer flex items-center justify-center"
                >
                    <FaCamera size={24} />
                </label>
                <input
                    type="file"
                    id="banner-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleBannerChange}
                />
            </div>

            {/* Profile Picture */}
            <div className="relative mt-10 ml-6">
                <img
                    src={profileUrl}
                    alt="Profile"
                    className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-lg profile-avatar"
                />

                {/* Profile Upload Button */}
                <label
                    htmlFor="profile-upload"
                    className="absolute bottom-2 left-15 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600 cursor-pointer flex items-center justify-center"
                >
                    <FaCamera size={20} />
                </label>
                <input
                    type="file"
                    id="profile-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileChange}
                />

                {/* Channel details */}

            </div>

            <div className="ml-6 -mt-30 profile-info">
                <h1 className="text-2xl font-bold ml-42 ">Spidey WebGurl</h1>
                <p className="ml-42">1M Views</p>
                <p className="mt-2 ml-42">
                    This is Spidey-Webgurl channel Subscribe and share this channel to know more & learn more
                </p>

                <div className="ml-42 mt-4 flex items-center space-x-4">
                    <button
                        onClick={toggleSubscribe}
                        aria-pressed={subscribed}
                        className={
                            (subscribed
                                ? 'bg-gray-300 text-black'
                                : 'bg-red-600 text-white') +
                            ' px-4 py-2 rounded-md font-semibold'
                        }
                    >
                        {subscribed ? 'Subscribed' : 'Subscribe'}
                    </button>

                    <span className="text-sm text-gray-600">
                        {Intl.NumberFormat().format(subCount)} subscribers
                    </span>
                </div>
            </div>

            <Tabs />


        </div>

    );
};

export default Profile;