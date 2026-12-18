import RightSideBar from "@/components/HomePage/RightSideBar";

const Loading = () => {
    
    return (
        <div className="max-w-7xl mx-auto px-4 py-6">


            {/* Main 3-Column Grid (3 - 6 - 3) */}
            <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="col-span-3"> </div>


                {/* Center Column: Main News Feed */}
                <section className="col-span-6 space-y-6">
                    <h2 className="text-xl font-semibold text-neutral-700">
                        News by category
                    </h2>

                    <div className=" max-w-7xl mx-auto border border-gray-200 rounded-md overflow-hidden">
                        {/* Card Author Header */}
                        <div className="bg-gray-100 p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-300" />
                                <div className="space-y-1">
                                    <div className="h-3 w-28 bg-gray-300" />
                                    <div className="h-2.5 w-20 bg-gray-200" />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-5 h-5 bg-gray-300" />
                                <div className="w-5 h-5 bg-gray-300" />
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5 space-y-4">
                            <div className="h-6 w-3/4 bg-gray-200" />
                            <div className="w-full h-64 bg-gray-200 rounded-md" />
                            <div className="space-y-2">
                                <div className="h-3 w-full bg-gray-200" />
                                <div className="h-3 w-5/6 bg-gray-200" />
                            </div>

                            {/* Card Footer */}
                            <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                                <div className="h-4 w-32 bg-gray-200" />
                                <div className="h-4 w-16 bg-gray-200" />
                            </div>
                        </div>
                    </div>

                </section>

                <RightSideBar />
            </main>
        </div>

    );
};

export default Loading;