import resolveImageUrl from '../../utils/resolveImageUrl';

const Background = ({ image, name, location, duration }) => {
    return (
        <div
            className="w-full relative bg-no-repeat bg-cover h-[500px] z-0 rounded-xl overflow-hidden"
            style={{
                backgroundImage: `url(${resolveImageUrl(`/tours/${image}`)})`,
            }}
        >
            <div className="relative top-0 left-0 w-full h-full z-10 bg-black/50 flex items-center justify-center flex-col gap-5 ">
                <h2 className="text-8xl font-bold font-manrope text-white">
                    {name}
                </h2>
                <h6 className="text-xl font-bold font-manrope text-white">
                    <div className="group mt-4 inline-flex flex-wrap items-center space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-4 ">
                        <div className="flex gap-1.5">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="size-6 text-green-500"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                                />
                            </svg>
                            {location}
                        </div>
                        <div className="flex gap-1.5">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="size-6 text-green-500"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                                />
                            </svg>
                            {duration} days
                        </div>
                    </div>
                </h6>
            </div>
        </div>
    );
};

export default Background;
