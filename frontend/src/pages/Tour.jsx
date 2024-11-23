import { useParams } from 'react-router-dom';
import useAxiosFetch from '../hooks/useAxiosFetch';
import Loading from '../components/Loading';
import Background from '../components/Background';
import Gallery from '../components/Gallery';
import Features from '../components/Features';
import Maps from '../components/Maps';
import BookNow from '../components/BookNow';
import Error from '../components/Error';

const Tour = () => {
    const { id } = useParams();
    const { response, loading, error } = useAxiosFetch(`/tours/${id}`);

    const tour = response?.data?.doc || {};

    return (
        <>
            {loading ? (
                <div className="container px-12 py-24 mx-auto">
                    <Loading />
                </div>
            ) : error ? (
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
                            error.response.data.message || error.response.data
                        }
                    />
                )
            ) : (
                <>
                    <div className="py-12 px-24 mx-auto bg-gray-50">
                        <Background
                            image={tour.imageCover}
                            name={tour.name}
                            location={tour.startLocation.description}
                            duration={tour.duration}
                        />
                        <Features tour={tour} />
                        <Gallery images={tour.images} />
                        <div className="py-12 mx-auto">
                            <div className="col-span-1 lg:col-span-2 border-2 rounded-lg border-gray-200 border-opacity-50 p-8 bg-gray-150">
                                <Maps locations={[...tour.locations]} />
                            </div>
                        </div>
                        <BookNow />
                    </div>
                </>
            )}
        </>
    );
};

export default Tour;
