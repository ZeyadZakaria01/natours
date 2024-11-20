import { NavLink } from 'react-router-dom';
import resolveImageUrl from '../../utils/resolveImageUrl';

const NotFound = () => {
    return (
        <>
            <section className="py-12 relative">
                <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
                    <div className="w-full justify-start items-center gap-8 grid lg:grid-cols-2 grid-cols-1">
                        <div className="w-full flex-col justify-start lg:items-start items-center gap-10 inline-flex">
                            <div className="w-full flex-col justify-start lg:items-start items-center gap-4 flex">
                                <p className="text-7xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight dark:text-black">
                                    404
                                </p>
                                <p className="text-3xl md:text-4xl lg:text-5xl mt-2 font-bold leading-none tracking-tight dark:text-black">
                                    Page Not Found
                                </p>
                                <p className="text-lg md:text-xl lg:text-2xl text-gray-500 my-12">
                                    Sorry, the page you are looking for could
                                    not be found.
                                </p>
                            </div>
                            <div className="flex items-center mt-6 gap-x-3">
                                <NavLink
                                    to="/"
                                    className="px-8 py-3 font-semibold rounded bg-green-500 dark:text-gray-50"
                                >
                                    Back to homepage
                                </NavLink>
                                <NavLink
                                    to="/contact"
                                    className="p-4 hover:text-green-500 duration-200 cursor-pointer active"
                                >
                                    Contact support{' '}
                                    <span aria-hidden="true">&rarr;</span>
                                </NavLink>
                            </div>
                        </div>
                        <img
                            className="lg:mx-0 mx-auto h-full rounded-3xl object-cover"
                            src={resolveImageUrl('/pages/notFound.jpg')}
                            alt="404 Not Found"
                        />
                    </div>
                </div>
            </section>
        </>
    );
};

export default NotFound;
