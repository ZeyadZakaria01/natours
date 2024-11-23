const Contact = () => {
    return (
        <>
            <div className="py-24 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div>
                        <h1 className="text-gray-900 text-4xl font-extrabold leading-none  tracking-tight">
                            We’d love to hear from you!{' '}
                            <span className="text-green-500">Reach Out</span>
                        </h1>
                        <p className="mt-8 max-w-4xl text-xl text-gray-500">
                            Ready to start planning your next adventure or have
                            questions about our tours? We’re here to help!
                            Contact us to learn more about our offerings,
                            customize your itinerary, or get assistance with
                            bookings. Our team is dedicated to making your
                            travel experience seamless and unforgettable. Reach
                            out today, and let’s start creating your dream
                            journey!
                        </p>
                    </div>

                    <div className="mt-20 max-w-5xl">
                        <div className="grid grid-cols-1 gap-12 mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            <div className="p-4 rounded-lg bg-green-50 md:p-6">
                                <span className="inline-block p-3 text-green-500 rounded-lg bg-green-100/80">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                        />
                                    </svg>
                                </span>

                                <h2 className="mt-4 text-base font-medium text-gray-800">
                                    Chat to sales
                                </h2>
                                <p className="mt-2 text-sm text-gray-500">
                                    Speak to our friendly team.
                                </p>
                                <p className="mt-2 text-sm text-green-500">
                                    info@natours.com
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-green-50 md:p-6">
                                <span className="inline-block p-3 text-green-500 rounded-lg bg-green-100/80">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="w-6 h-6"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </span>

                                <h2 className="mt-4 text-base font-medium text-gray-800">
                                    Store hours
                                </h2>
                                <p className="mt-2 text-sm text-gray-500">
                                    We’re here to help you.
                                </p>
                                <p className="mt-2 text-sm text-green-500">
                                    Mon-Fri from 8am to 5pm
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-green-50 md:p-6">
                                <span className="inline-block p-3 text-green-500 rounded-lg bg-green-100/80 ">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                                        />
                                    </svg>
                                </span>

                                <h2 className="mt-4 text-base font-medium text-gray-800 ">
                                    Visit us
                                </h2>
                                <p className="mt-2 text-sm text-gray-500 ">
                                    Visit our office HQ..
                                </p>
                                <p className="mt-2 text-sm text-green-500 ">
                                    123 Main St, Suite 100
                                </p>
                            </div>

                            <div className="p-4 rounded-lg bg-green-50 md:p-6 ">
                                <span className="inline-block p-3 text-green-500 rounded-lg bg-green-100/80">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                                        />
                                    </svg>
                                </span>

                                <h2 className="mt-4 text-base font-medium text-gray-800 ">
                                    Call us
                                </h2>
                                <p className="mt-2 text-sm text-gray-500 ">
                                    Mon-Fri from 8am to 5pm.
                                </p>
                                <p className="mt-2 text-sm text-green-500 ">
                                    +1 (555) 000-0000
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Contact;
