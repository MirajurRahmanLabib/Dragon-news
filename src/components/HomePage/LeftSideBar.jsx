import Link from "next/link";

const LeftSideBar = ({ categories, activeId }) => {
    return (
        <>
            {/* Left Sidebar: Categories & Featured Mini-Cards */}
            <aside className="col-span-3 space-y-6">
                <div>
                    <h2 className="text-xl font-semibold text-neutral-700 mb-4">
                        All Category
                    </h2>
                    <ul className="flex flex-col gap-1 text-center">
                        {categories.news_category.map(category => {
                            return <Link
                                href={`/category/${category.category_id}`}
                                className={`${activeId === category.category_id ? "bg-gray-300" : "bg-gray-100"} rounded-sm px-4 `}
                                key={category.category_id}>
                                <li>
                                    {category.category_name}
                                </li>
                            </Link>
                        })}

                    </ul>
                </div>

                {/* Left Sidebar Mini News Cards */}
                <div className="space-y-6">
                    {/* Map sidebar news items here */}
                    <article className="space-y-3">
                        <div className="w-full h-40 bg-neutral-200 rounded-md overflow-hidden">
                            {/* Thumbnail image */}
                        </div>
                        <h3 className="text-lg font-semibold text-neutral-700 leading-snug">
                            {/* Mini card title */}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-neutral-400">
                            <span className="font-medium text-neutral-600">
                                {/* Category tag */}
                            </span>
                            <span>{/* Date */}</span>
                        </div>
                    </article>
                </div>
            </aside>
        </>
    );
};

export default LeftSideBar;