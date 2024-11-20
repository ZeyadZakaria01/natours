import { useParams } from 'react-router-dom';
import useAxiosFetch from '../hooks/useAxiosFetch';
import Loading from '../components/Loading';
import Background from '../components/Background';
import Gallery from '../components/Gallery';
import Features from '../components/Features';
import Maps from '../components/Maps';

const Tour = () => {
    const { id } = useParams();
    const { response, loading, error } = useAxiosFetch(`/tours/${id}`);

    const tour = response?.data?.doc || {};

    return (
        <>
            {loading ? (
                <div className="container px-5 py-24 mx-auto">
                    <Loading />
                </div>
            ) : error ? (
                <div>Error: {error.message}</div>
            ) : (
                <>
                    <div className="py-4 px-12 mx-auto bg-gray-50">
                        <Background
                            image={tour.imageCover}
                            name={tour.name}
                            location={tour.startLocation.description}
                            duration={tour.duration}
                        />
                        <Features tour={tour} />
                        <Gallery images={tour.images} />
                        <Maps
                            locations={[tour.startLocation, ...tour.locations]}
                        />
                    </div>
                </>
            )}
        </>
    );
};

export default Tour;
