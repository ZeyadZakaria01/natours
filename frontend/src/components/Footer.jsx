import { NavLink } from 'react-router-dom';
import resolveImageUrl from '../../utils/resolveImageUrl';

const Footer = () => {
    return (
        <>
            <footer className="w-full rounded-lg">
                <div className="w-full  mx-auto p-4 md:py-8">
                    <div className="sm:flex sm:items-center sm:justify-between">
                        <NavLink to="/">
                            <img
                                src={resolveImageUrl('/shared/logo-green.png')}
                                alt="Logo"
                                className="h-6 w-auto"
                            />
                        </NavLink>
                        <ul className="flex flex-wrap items-center mb-1 text-l">
                            <li>
                                <NavLink
                                    to="/about"
                                    className="me-4 md:me-6 border-b-2 hover:text-green-500 duration-200 border-green-500 border-opacity-0"
                                >
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/contact"
                                    className="me-4 md:me-6 border-b-2 hover:text-green-500 duration-200 border-green-500 border-opacity-0"
                                >
                                    Contact us
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
                    <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
                        © 2024 Natours™ . All Rights Reserved.
                    </span>
                </div>
            </footer>
        </>
    );
};

export default Footer;
