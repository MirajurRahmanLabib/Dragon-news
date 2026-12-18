import logo from '@/assets/logo.png';
import Image from 'next/image';
const Header = () => {
    return (
        <>
            <div className='text-center mx-auto py-5 px-5 space-y-5'>
                <Image src={logo} alt='The Dragon News' />
                <p>Jurnalism with Fear or Favour</p>
                {/* <Suspense><p>{format(new Date(), "EEE, MMM dd, yyyy")} </p>
            </Suspense> */}

            </div>
            {/* Top Breaking News Ticker */}
            <section className="bg-neutral-100 p-3 flex items-center gap-4 mb-6">
                <span className="bg-rose-600 text-white px-5 py-2 font-medium text-base shrink-0">
                    Latest
                </span>
                <div className="flex-1 overflow-hidden whitespace-nowrap font-semibold text-neutral-700">
                    {/* Render ticker headlines here */}
                </div>
            </section>
        </>
    );
};

export default Header;