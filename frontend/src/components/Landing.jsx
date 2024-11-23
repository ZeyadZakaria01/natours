import { NavLink } from 'react-router-dom';
import resolveImageUrl from '../../utils/resolveImageUrl';

const Landing = () => {
    return (
        <section className="bg-white">
            <div className="grid max-w-screen-xl px-4 pt-20 pb-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12 lg:pt-28">
                <div className="mr-auto place-self-center lg:col-span-7">
                    <h1 className="max-w-2xl mb-4 text-4xl font-extrabold leading-none tracking-tight md:text-5xl xl:text-6xl dark:text-black">
                        Discover Your Next Adventure.
                    </h1>
                    <p className="max-w-2xl mb-6t text-gray-500 lg:mb-8 md:text-lg lg:text-xl">
                        Explore the world with us and book a trip that you will
                        never forget. We take care of all the details for you so
                        you can enjoy your vacation.
                    </p>
                    <div className="space-y-4 sm:flex sm:space-y-0 sm:space-x-4">
                        <NavLink
                            to="/tours"
                            className="rounded px-8 py-3 select-none bg-green-500 text-center align-middle font-sans text-sm font-bold text-white shadow-md shadow-green-500/20 transition-all hover:shadow-lg hover:shadow-green-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                        >
                            Explore Tours
                        </NavLink>
                    </div>
                </div>
                <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
                    <img src={resolveImageUrl('/pages/home.jpg')} />
                </div>
            </div>
        </section>
    );
};

export default Landing;
