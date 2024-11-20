import { NavLink } from 'react-router-dom';
import resolveImageUrl from '../../utils/resolveImageUrl';

const Navbar = () => {
    const getNavLinkClass = ({ isActive }) => {
        return (
            (isActive
                ? 'border-opacity-100 text-green-500'
                : 'border-opacity-0 hover:border-opacity-100 hover:text-green-500 duration-200 cursor-pointer') +
            ' p-4 border-b-2 border-green-500'
        );
    };

    return (
        <>
            {/* <!-- component --> */}
            <header className="header top-0 bg-white shadow-md flex items-center justify-between px-2 py-1">
                {/* <!-- logo --> */}
                <h1 className="w-3/12">
                    <NavLink to="/">
                        <img
                            src={resolveImageUrl('/shared/logo-green.png')}
                            alt="Logo"
                            className="h-6 w-auto"
                        />
                    </NavLink>
                </h1>

                {/* <!-- navigation --> */}
                <nav className="nav font-semibold text-lg">
                    <ul className="flex items-center">
                        <li>
                            <NavLink to="/" className={getNavLinkClass}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/tours" className={getNavLinkClass}>
                                Explore Tours
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={getNavLinkClass}>
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact" className={getNavLinkClass}>
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                {/* <!-- buttons ---> */}
                <div className="w-3/12 flex justify-end">
                    <NavLink
                        to="/login"
                        className="p-4 border items-center justify-center border-transparent bg-green-500 px-8 py-3 text-white border-lime-900 border-opacity-0 hover:border-opacity-100"
                    >
                        Log in <span aria-hidden="true">&rarr;</span>
                    </NavLink>
                </div>
            </header>
        </>
    );
};

export default Navbar;
