import LeftSideBar from "@/components/HomePage/LeftSideBar";
import NewsCard from "@/components/HomePage/NewsCard";
import RightSideBar from "@/components/HomePage/RightSideBar";



async function getCategories() {
    const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
    const data = await res.json();
    return data.data;
}

async function getNewsByCategoryId(category_id) {
    const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
    const data = await res.json();
    return data.data;
}


const NewsCategoryPage = async ({ params }) => {
    const { id } = await params;

    const categories = await getCategories();
    console.log(categories);

    const news = await getNewsByCategoryId(id);
    console.log(news, "news");
    return (
        <div className="max-w-7xl mx-auto px-4 py-6">


            {/* Main 3-Column Grid (3 - 6 - 3) */}
            <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <LeftSideBar categories={categories} activeId={id} />


                {/* Center Column: Main News Feed */}
                <section className="col-span-6 space-y-6">
                    <h2 className="text-xl font-semibold text-neutral-700">
                        News by category 
                    </h2>

                    {news.length > 0 ? news.map(n => { return <NewsCard key={n._id} n={n}></NewsCard> }) : <h2> No News Found</h2>}

                    
                </section>

                <RightSideBar />
            </main>
        </div>
    );
};

export default NewsCategoryPage;