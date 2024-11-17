import useAxiosFetch from '../hooks/useAxiosFetch';
import Loading from '../components/Loading';
import Card from '../components/Card';

const Tours = () => {
    const { response, loading, error } = useAxiosFetch('/tours');

    const tours = response?.data?.docs || [];

    return (
        <>
            <div className="container px-5 py-24 mx-auto">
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
        </>
    );
};

export default Tours;
