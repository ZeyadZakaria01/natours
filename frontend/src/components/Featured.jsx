import { NavLink } from 'react-router-dom';
import useAxiosFetch from '../hooks/useAxiosFetch';
import Loading from '../components/Loading';
import Card from '../components/Card';

const Featured = () => {
    const { response, loading, error } = useAxiosFetch('/tours//top-3-cheap');

    const tours = response?.data?.docs || [];

    return (
        <>
            <section className="text-gray-600 body-font">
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
                        ) : error ? (
                            <div>Error: {error.message}</div>
                        ) : (
                            <div className="flex flex-wrap -m-4">
                                {tours.map((tour) => (
                                    <Card key={tour._id} tour={tour} />
                                ))}
                            </div>
                        )}
                    </div>
                    <button className="flex mx-auto mt-16 text-white bg-green-500 border-0 py-2 px-8 focus:outline-none rounded text-lg">
                        <NavLink to="/tours">Explore More</NavLink>
                    </button>
                </div>
            </section>
        </>
    );
};

export default Featured;
