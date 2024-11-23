import { NavLink } from 'react-router-dom';
import resolveImageUrl from '../../utils/resolveImageUrl';

const Error = ({ statusCode, name, message }) => {
    let returnLink = '/';
    let returnMessage = 'Back to Homepage';
    if (statusCode == 401) {
        returnLink = '/login';
        returnMessage = (
            <>
                Log in <span aria-hidden="true">&rarr;</span>
            </>
        );
    }
    return (
        <section className="py-12 relative flex items-center h-screen bg-gray-50">
            <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
                <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 place-items-center">
                    <div className="w-full flex flex-col items-center lg:items-start text-center lg:text-left gap-10">
                        <div className="flex flex-col items-center lg:items-start gap-3">
                            <p className="text-7xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight text-gray-400">
                                {statusCode}
                            </p>
                            <p className="text-3xl md:text-4xl lg:text-5xl mt-2 font-bold leading-none tracking-tight text-gray-400">
                                {name}
                            </p>
                            <p className="text-lg md:text-xl lg:text-2xl text-gray-500 my-12">
                                {message}
                            </p>
                            <div className="flex flex-wrap justify-center lg:justify-start items-center mt-0 gap-x-3">
                                <NavLink
                                    to={returnLink}
                                    className="block text-lg select-none rounded bg-green-500 py-3.5 px-7 text-center align-middle font-sans font-bold text-white shadow-md shadow-green-500/20 transition-all hover:shadow-lg hover:shadow-green-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                >
                                    {returnMessage}
                                </NavLink>
                                <NavLink
                                    to="/contact"
                                    className="p-4 text-lg hover:text-green-500 duration-200 cursor-pointer active"
                                >
                                    Contact support{' '}
                                    <span aria-hidden="true">&rarr;</span>
                                </NavLink>
                            </div>
                        </div>
                    </div>
                    <img
                        className="lg:mx-0 mx-auto rounded-3xl object-cover max-h-[350px] lg:max-h-[550px] w-auto"
                        src={resolveImageUrl('/shared/error.png')}
                        alt="404 Not Found"
                    />
                </div>
            </div>
        </section>
    );
};

export default Error;
