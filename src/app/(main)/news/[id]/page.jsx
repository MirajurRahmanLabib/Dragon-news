import Image from "next/image";
import Link from "next/link";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaRegEye, FaStar } from "react-icons/fa";

async function getNewsDetailsById(id) {
    const res = await fetch(`https://openapi.programming-hero.com/api/news/${id}`);
    const data = await res.json();
    return data.data[0];
}

const NewsDetailsPage = async ({ params }) => {
    const { id } = await params;
    console.log(id, "params");

    const n = await getNewsDetailsById(id);
    
    return (
        <div className="container mx-auto max-w-7xl m-4">
            <div className="font-bold text-2xl pb-4">Dragon News </div>
            <article className="border border-neutral-200 rounded-md overflow-hidden bg-white">
                {/* Card Header: Author & Actions */}
                <div className="bg-neutral-100 px-5 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-neutral-300 overflow-hidden">
                            <Image src={n.author?.img}
                                alt={n.author?.name}
                                width={40}
                                height={40} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-neutral-700">
                                {n.author?.name}
                            </p>
                            <p className="text-xs text-neutral-500">
                                {n.author?.published_date}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-neutral-500">
                        <button
                            type="button"
                            aria-label="Bookmark"
                            className="hover:text-neutral-800 transition"
                        >
                            {/* Bookmark Icon */}
                            <CiBookmark />
                        </button>
                        <button
                            type="button"
                            aria-label="Share"
                            className="hover:text-neutral-800 transition"
                        >
                            {/* Share Icon */}
                            <CiShare2 />
                        </button>
                    </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4">
                    
                    <div className="w-full bg-neutral-200 rounded-md">
                        <Image src={n.image_url} alt="article img" width={900} height={600} className="w-full" />
                    </div>

                    <h3 className="text-xl font-bold text-neutral-700 leading-snug">
                        {n.title}
                    </h3>

                    <p className="text-sm text-neutral-500 leading-relaxed">
                        {n.details}
                    </p>

                    

                    {/* Card Footer: Rating & Views */}
                    <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-sm text-neutral-500">
                        

                        <div className="flex items-center gap-2">
                            {/* Eye icon */}
                            <FaRegEye />
                            <span className="font-medium text-neutral-600">
                                {n.total_view}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="flex items-center text-amber-400">
                                {/* Star icons */}
                                <FaStar />

                            </div>
                            <span className="font-medium text-neutral-600">
                                {n.rating.number}
                            </span>
                        </div>
                        <div>
                        <Link
                            href={`/category/${n.category_id}`}
                            className="text-sm font-semibold text-amber-500 hover:text-amber-600 transition"
                        >
                            Read More News of this category 
                        </Link>
                    </div>
                    </div>
                </div>
            </article>


        </div>
    );
};

export default NewsDetailsPage;