import Error from '../components/Error';

const NotFound = () => {
    return (
        <Error
            statusCode="404"
            name="Page Not Found"
            message="Sorry, the page you are looking for could not be found."
        />
    );
};

export default NotFound;
