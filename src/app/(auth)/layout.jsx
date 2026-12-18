import Navbar from "@/components/shared/navbar/Navbar";

const AuthLayout = ({children}) => {
    return (
        <div className="min-h-screen bg-[#f3f3f3] text-[#403f3f] font-sans">
            <div className="max-w-7xl mx-auto px-4 py-6">
            <Navbar></Navbar>
            {children}
            </div>
        </div>
    );
};

export default AuthLayout;