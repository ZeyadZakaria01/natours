import { NavLink } from 'react-router-dom';
import resolveImageUrl from '../../utils/resolveImageUrl';

const About = () => {
    return (
        <>
            <section className="py-12 relative">
                <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
                    <div className="w-full justify-start items-center gap-8 grid lg:grid-cols-2 grid-cols-1">
                        <div className="w-full flex-col justify-start lg:items-start items-center gap-10 inline-flex">
                            <div className="w-full flex-col justify-start lg:items-start items-center gap-4 flex">
                                <h1 className="text-gray-900 text-4xl font-extrabold leading-none  tracking-tight dark:text-black">
                                    Creating Meaningful Connections Through
                                    Travel
                                </h1>
                                <p className="text-gray-500 text-base font-normal leading-relaxed lg:text-start text-center">
                                    At Natours, we believe travel connects
                                    people and cultures, fostering unity and
                                    understanding. We collaborate with local
                                    communities to offer authentic experiences
                                    that honor diverse perspectives. Our tours
                                    provide unforgettable adventures while
                                    empowering local economies and preserving
                                    cultural heritage. Choosing Natours means
                                    exploring new destinations and contributing
                                    to a connected, respectful world. Join us
                                    for journeys that inspire, uplift, and
                                    create lasting positive impact.
                                </p>
                            </div>
                            <NavLink
                                to="/tours"
                                className="select-none bg-green-500 py-2 rounded px-8 text-lg  text-center align-middle font-semibold text-white shadow-md shadow-green-500/20 transition-all hover:shadow-lg hover:shadow-green-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                            >
                                Explore Tours
                            </NavLink>
                        </div>
                        <img
                            className="lg:mx-0 mx-auto h-full rounded-3xl object-cover"
                            src={resolveImageUrl('/pages/about.jpg')}
                            alt="about Us image"
                        />
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
