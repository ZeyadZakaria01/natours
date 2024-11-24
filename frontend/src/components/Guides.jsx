import config from './../config';

const Guides = ({ guides }) => {
    return (
        <div className="container mx-auto">
            <h2 className="font-semibold text-xs sm:text-xs md:text-3xl mb-5">
                Your Tour Guides
            </h2>
            <div className="flex flex-wrap -m-2">
                {guides.map((guide, index) => (
                    <div
                        key={index}
                        className={`py-2 px-3 lg:w-1/${guides.length} md:w-1/${guides.length} w-full`}
                    >
                        <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                            <img
                                alt="user"
                                className="w-16 h-16 bg-gray-100 object-cover object-center flex-shrink-0 rounded-full mr-4"
                                src={`${config.env.API_UPLOAD_ENDPOINT}/users/${guide.photo}`}
                            />
                            <div className="flex-grow">
                                <h2 className="text-gray-900 title-font font-medium">
                                    {guide.name}
                                </h2>
                                <p className="text-gray-500">{guide.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Guides;
