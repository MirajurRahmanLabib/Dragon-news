import { FaGithub, FaGoogle } from "react-icons/fa";

const RightSideBar = () => {
    return (
        <>
            {/* Right Sidebar: Social Login, Find Us On, Q-Zone */}
            <aside className="lg:col-span-3 space-y-8">
                {/* Login With */}
                <div>
                    <h2 className="text-xl font-semibold text-neutral-700 mb-4">
                        Login With
                    </h2>
                    <div className="space-y-2.5">
                        <button
                            type="button"
                            className="w-full py-2.5 px-4 border border-sky-500 text-sky-500 hover:bg-sky-50 rounded-md font-medium text-sm flex items-center justify-center gap-2 transition"
                        >
                            <FaGoogle />
                            <span> Login with Google</span>
                        </button>
                        <button
                            type="button"
                            className="w-full py-2.5 px-4 border border-neutral-700 text-neutral-700 hover:bg-neutral-100 rounded-md font-medium text-sm flex items-center justify-center gap-2 transition"
                        >
                            <FaGithub />
                            <span>Login with Github</span>
                        </button>
                    </div>
                </div>

                {/* Find Us On */}
                <div>
                    <h2 className="text-xl font-semibold text-neutral-700 mb-4">
                        Find Us On
                    </h2>
                    <div className="border border-neutral-200 rounded-md divide-y divide-neutral-200">
                        <a
                            href="#"
                            className="flex items-center gap-3 p-4 text-neutral-600 hover:bg-neutral-50 transition"
                        >
                            <span className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-blue-600">
                                {/* Facebook Icon */}
                            </span>
                            <span className="text-sm font-medium">Facebook</span>
                        </a>
                        <a
                            href="#"
                            className="flex items-center gap-3 p-4 text-neutral-600 hover:bg-neutral-50 transition"
                        >
                            <span className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-sky-500">
                                {/* Twitter Icon */}
                            </span>
                            <span className="text-sm font-medium">Twitter</span>
                        </a>
                        <a
                            href="#"
                            className="flex items-center gap-3 p-4 text-neutral-600 hover:bg-neutral-50 transition"
                        >
                            <span className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-pink-600">
                                {/* Instagram Icon */}
                            </span>
                            <span className="text-sm font-medium">Instagram</span>
                        </a>
                    </div>
                </div>
                Q Zone
                <div className="">

                </div>
            </aside>
        </>
    );
};

export default RightSideBar;