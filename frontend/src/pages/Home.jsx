import { NavLink } from 'react-router-dom';
import home from '../assets/images/home.jpg';

const Home = () => {
    return (
        <>
            {/* <!-- component --> */}
            <section className="bg-white">
                <div className="grid max-w-screen-xl px-4 pt-20 pb-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12 lg:pt-28">
                    <div className="mr-auto place-self-center lg:col-span-7">
                        <h1 className="max-w-2xl mb-4 text-4xl font-extrabold leading-none tracking-tight md:text-5xl xl:text-6xl dark:text-black">
                            Discover Your Next Adventure.
                        </h1>
                        <p className="max-w-2xl mb-6t text-gray-500 lg:mb-8 md:text-lg lg:text-xl">
                            Explore the world with us and book a trip that you
                            will never forget. We take care of all the details
                            for you so you can enjoy your vacation.
                        </p>
                        <div className="space-y-4 sm:flex sm:space-y-0 sm:space-x-4">
                            <NavLink
                                to="/tours"
                                className="px-8 py-3 font-semibold rounded bg-green-500 dark:text-gray-50"
                            >
                                Explore Tours
                            </NavLink>
                            <NavLink
                                to="/login"
                                className="p-4 border items-center justify-center border-transparent bg-green-500 px-8 py-3 text-white border-lime-900 border-opacity-0 hover:border-opacity-100"
                            >
                                Log in <span aria-hidden="true">&rarr;</span>
                            </NavLink>
                        </div>
                    </div>
                    <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
                        <img src={home} />
                    </div>
                </div>
            </section>
            {/* <!-- TODO: Add top tours in another section --> */}
        </>
    );
};

export default Home;
