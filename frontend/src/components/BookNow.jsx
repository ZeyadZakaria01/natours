import { NavLink } from 'react-router-dom';
const BookNow = () => {
    return (
        <div className="container flex flex-col items-center px-4 py-12 mx-auto text-center">
            <h2 className="max-w-2xl mx-auto text-2xl font-semibold tracking-tight text-gray-800 xl:text-3xl ">
                Do not miss out on this opportunity!{' '}
                <span className="text-green-500">Book now</span>
            </h2>

            <p className="max-w-4xl mt-6 text-center text-gray-500">
                Do not miss out on this opportunity to elevate your business.
                Join us and experience unparalleled growth and success. Our team
                of experts is dedicated to providing you with the best services
                and support. Take the leap and transform your future today!
            </p>

            <div className="inline-flex w-full mt-6 sm:w-auto">
                <div type="button" data-ripple-light="true">
                    <NavLink
                        to={``}
                        className="block w-full select-none rounded-lg bg-green-500 py-3.5 px-7 text-center align-middle font-sans text-sm font-bold uppercase text-white shadow-md shadow-green-500/20 transition-all hover:shadow-lg hover:shadow-green-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                    >
                        Book now
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default BookNow;
