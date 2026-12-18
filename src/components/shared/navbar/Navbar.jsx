import Link from "next/link";
import NavLink from "./NavLink";


const Navbar = () => {

    return (
        <>

            {/* Navbar */}
            <header className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 mb-12">
                <div className="hidden md:block" />

                <nav className="flex justify-center items-center gap-6 text-neutral-500 text-base">
                    <NavLink href="/" className={"font-bold"}>
                        Home
                    </NavLink>
                    <NavLink href="/about">
                        About
                    </NavLink>
                    <NavLink href="/career">
                        Career
                    </NavLink>
                </nav>

                <div className="flex justify-center md:justify-end items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center overflow-hidden">
                        <svg
                            xmlns="http://w3.org"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-7 h-7 mt-1"
                        >
                            <path
                                fillRule="evenodd"
                                d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <Link
                        href="/login"
                        className="bg-[#403f3f] hover:bg-neutral-800 text-white font-semibold px-9 py-2 transition"
                    >
                        Login
                    </Link>
                </div>
            </header>
        </>
    );
};

export default Navbar;