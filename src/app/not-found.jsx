import Link from "next/link";

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-7xl font-extrabold text-blue-600">404</h1>
            <h2 className="mt-4 text-2xl font-bold text-gray-800">
                Page Not Found
            </h2>
            <p className="mt-2 text-gray-500 max-w-md">
                Sorry, we couldn’t find the page you’re looking for. It might have been moved or deleted.
            </p>
            <Link
                href="/"
                className="mt-6 px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
            >
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;