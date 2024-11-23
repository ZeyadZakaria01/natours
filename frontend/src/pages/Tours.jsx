import useAxiosFetch from '../hooks/useAxiosFetch';
import Loading from '../components/Loading';
import Card from '../components/Card';
import Error from '../components/Error';

const Tours = () => {
    const { response, loading, error } = useAxiosFetch('/tours');

    const tours = response?.data?.docs || [];

    return (
        <>
            {loading ? (
                <div className="container px-5 py-24 mx-auto">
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
                <div className="container px-5 py-24 mx-auto flex flex-wrap -m-4">
                    {tours.map((tour) => (
                        <Card key={tour._id} tour={tour} />
                    ))}
                </div>
            )}
        </>
    );
};

export default Tours;
