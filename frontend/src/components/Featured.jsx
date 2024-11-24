import { NavLink } from 'react-router-dom';
import useAxiosFetch from '../hooks/useAxiosFetch';
import Loading from '../components/Loading';
import Card from '../components/Card';
import Error from './Error';

const Featured = () => {
    const { response, loading, error } = useAxiosFetch('/tours/top-3-cheap');

    const tours = response?.data?.docs || [];

    return (
        <>
            <section className="text-gray-600 body-font shadow-inner">
                <div className="container px-5 py-10 mx-auto">
                    <div className="text-center mb-20">
                        <h1 className="sm:text-5xl text-4xl font-extrabold title-font text-green-500 mb-4">
                            Featured Tours
                        </h1>
                        <p className="text-l leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto text-gray-500s">
                            Discover our top 3 affordable tours, offering
                            unforgettable experiences without breaking the bank.
                            These curated adventures bring you the best in
                            travel at budget-friendly prices, perfect for
                            exploring breathtaking destinations and creating
                            lasting memories.
                        </p>
                        <div className="flex mt-6 justify-center">
                            <div className="w-16 h-1 rounded-full bg-green-500 inline-flex"></div>
                        </div>
                    </div>
                    <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4 md:space-y-0 space-y-6 justify-center">
                        {loading ? (
                            <Loading />
                        ) : error ? ( // TODO: Handle error using alert instead of Error component
                            !error.response ? (
                                <Error
                                    statusCode={500}
                                    name="Internal Server Error"
                                    message="Something went wrong. Please try again later."
                                />
                            ) : (
                                <Error
                                    statusCode={error.response.status}
                                    name={error.response.statusText}
                                    message={
                                        error.response.data.message ||
                                        error.response.data
                                    }
                                />
                            )
                        ) : (
                            <div className="flex flex-wrap -m-4">
                                {tours.map((tour) => (
                                    <Card key={tour._id} tour={tour} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="container flex flex-col items-center px-4 py-12 mx-auto text-center">
                    <h2 className="max-w-2xl mx-auto text-2xl font-bold tracking-tight text-gray-800 xl:text-3xl ">
                        Do not miss out!{' '}
                        <span className="text-green-500">Explore More</span>
                    </h2>

                    <p className="max-w-4xl mt-6 text-center text-gray-500">
                        Unleash the potential for growth and success with our
                        exclusive tours! Step into a world of opportunities,
                        designed to empower your vision and take your business
                        to new heights. Let us guide you on this transformative
                        journey — your success story starts here!
                    </p>

                    <div
                        type="button"
                        data-ripple-light="true"
                        className="flex mx-auto mt-6"
                    >
                        <NavLink
                            to={`/tours`}
                            className="select-none bg-green-500 py-2 rounded px-8 text-base  text-center align-middle font-semibold text-white shadow-md shadow-green-500/20 transition-all hover:shadow-lg hover:shadow-green-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                        >
                            Explore More
                        </NavLink>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Featured;
