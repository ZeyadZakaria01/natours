import about from '../assets/images/about.jpg';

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
                                    At Natours, we believe that travel is a
                                    powerful way to connect people and cultures,
                                    fostering a sense of unity and mutual
                                    understanding. Through our collaborative
                                    approach, we work closely with local
                                    communities, guides, and artisans to offer
                                    authentic experiences that honor diverse
                                    perspectives and traditions. Each of our
                                    tours is designed to not only provide
                                    unforgettable adventures but also empower
                                    the communities we visit, supporting local
                                    economies and preserving cultural heritage.
                                    By choosing Natours, you are not just
                                    exploring new destinations; you are
                                    contributing to a more connected, respectful
                                    world where travel is a bridge that brings
                                    us closer together. Join us to experience
                                    journeys that inspire, uplift, and create
                                    lasting positive impacts.
                                </p>
                            </div>
                            <button className="sm:w-fit w-full px-3.5 py-2 bg-green-500 hover:bg-indigo-800 transition-all duration-700 ease-in-out rounded-lg shadow-[0px_1px_2px_0px_rgba(16,_24,_40,_0.05)] justify-center items-center flex">
                                <span className="px-1.5 text-white text-sm font-medium leading-6">
                                    Explore Tours
                                </span>
                            </button>
                        </div>
                        <img
                            className="lg:mx-0 mx-auto h-full rounded-3xl object-cover"
                            src={about}
                            alt="about Us image"
                        />
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
