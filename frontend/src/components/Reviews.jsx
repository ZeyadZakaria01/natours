import config from '../config';
import { useState } from 'react';

const Reviews = ({ reviews }) => {
    const [displayedReviews, setDisplayedReviews] = useState(
        reviews.slice(0, 3)
    );
    const [showMore, setShowMore] = useState(3);

    const handleShowMore = () => {
        setDisplayedReviews(reviews.slice(0, showMore + 3));
        setShowMore(showMore + 3);
    };

    return (
        <div className="relative">
            <div className="w-full max-w-7xl px-4 md:px-5 lg-6 mx-auto">
                <div className="grid grid-cols-12 py-6 border-y border-gray-200 mb-11">
                    <div className="col-span-12 lg:col-span-10 ">
                        <h5 className="font-manrope font-semibold text-2xl leading-9 text-black text-center">
                            Reviews
                        </h5>
                    </div>
                    <div className="col-span-12 lg:col-span-1 max-lg:hidden">
                        <h5 className="font-manrope font-semibold text-2xl leading-9 text-black text-center">
                            Rating
                        </h5>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-8">
                    {displayedReviews.map((review, index) => (
                        <div
                            key={index}
                            className="grid grid-cols-12 max-w-full mx-auto"
                        >
                            <div className="col-span-12 lg:col-span-10 ">
                                <div className="sm:flex gap-6">
                                    <img
                                        src={`${config.env.API_UPLOAD_ENDPOINT}/users/${review.user.photo}`}
                                        alt="Robert image"
                                        className="w-32 h-32 rounded-full object-cover"
                                    />
                                    <div className="text">
                                        <p className="font-medium text-lg leading-8 text-gray-900 mb-2">
                                            {review.user.name}
                                        </p>
                                        <p className="font-normal text-base leading-7 text-gray-400 mb-4 max-w-2xl">
                                            {review.review}{' '}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-12 lg:col-span-2 max-lg:hidden flex lg:items-center flex-row lg:flex-col justify-center max-lg:pt-6 ">
                                <div className="flex items-center gap-2 lg:justify-between w-full mb-5">
                                    {[...Array(Math.floor(review.rating))].map(
                                        (_, index) => (
                                            <svg
                                                key={index}
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="30"
                                                height="30"
                                                viewBox="0 0 30 30"
                                                fill="none"
                                            >
                                                <g clipPath="url(#clip0_13624_2090)">
                                                    <path
                                                        d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                                        fill="#FBBF24"
                                                    />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_13624_2090">
                                                        <rect
                                                            width="30"
                                                            height="30"
                                                            fill="white"
                                                        />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                        )
                                    )}
                                    {[
                                        ...Array(5 - Math.floor(review.rating)),
                                    ].map((_, index) => (
                                        <svg
                                            key={index}
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="30"
                                            height="30"
                                            viewBox="0 0 30 30"
                                            fill="none"
                                        >
                                            <g clipPath="url(#clip0_13624_2090)">
                                                <path
                                                    d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                                    fill="#D1D5DB"
                                                />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_13624_2090">
                                                    <rect
                                                        width="30"
                                                        height="30"
                                                        fill="white"
                                                    />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    ))}
                                </div>
                                <p className="font-medium text-lg leading-8 text-gray-400 lg:text-center whitespace-nowrap">
                                    {review.rating} out of 5
                                </p>
                            </div>
                        </div>
                    ))}
                    <div
                        className="m-8 text-center"
                        hidden={displayedReviews.length === reviews.length}
                    >
                        <button
                            type="button"
                            className="inline-flex cursor-pointer items-center justify-center rounded text-xs font-bold uppercase tracking-widest text-gray-500 transition-all duration-200 ease-in-out hover:text-gray-900"
                            onClick={handleShowMore}
                        >
                            <svg
                                className="mr-3 block h-4 w-4 align-middle uppercase tracking-wider"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                    className="uppercase"
                                ></path>
                            </svg>
                            Load more reviews
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reviews;
