import { useParams } from 'react-router-dom';
import useAxiosFetch from '../hooks/useAxiosFetch';
import Loading from '../components/Loading';
import Background from '../components/Background';
import Gallery from '../components/Gallery';
import Features from '../components/Features';
import Maps from '../components/Maps';
import BookNow from '../components/BookNow';
import Error from '../components/Error';
import Reviews from '../components/Reviews';

const Tour = () => {
    const { id } = useParams();
    const { response, loading, error } = useAxiosFetch(`/tours/slug/${id}`);

    const tour = response?.data?.doc || {};

    return (
        <>
            {loading ? (
                <div className="container px-12 py-24 mx-auto">
                    <Loading />
                </div>
            ) : error ? (
                <Error
                    statusCode={404}
                    name="Page Not Found"
                    message="Sorry, the tour you are looking for could not be found."
                />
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
                                <BookNow />
                            </div>
                        </div>
                        <div className="mx-auto">
                            <div className="col-span-1 lg:col-span-2 border-2 rounded-lg border-gray-200 border-opacity-50 p-8 bg-gray-150">
                                <Reviews reviews={tour.reviews} />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default Tour;
