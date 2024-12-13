import { NavLink } from 'react-router-dom';
import resolveImageUrl from '../utils/resolveImageUrl';
import Dropdown from '../components/Dropdown';
import useAuthContext from '../hooks/useAuthContext';

const Navbar = () => {
    const getNavLinkClass = ({ isActive }) => {
        return (
            'px-5 py-3 border-b-2 border-green-500 ' +
            (isActive
                ? 'border-opacity-100 text-green-500'
                : 'border-opacity-0 hover:border-opacity-100 hover:text-green-500 duration-200 cursor-pointer')
        );
    };

    const { user } = useAuthContext();

    return (
        <div>
            {/* <!-- component --> */}
            <header className="header top-0 bg-white flex items-center justify-between px-2 py-1">
                {/* <!-- logo --> */}
                <h1 className="w-3/12">
                    <NavLink to="/">
                        <img
                            src={resolveImageUrl('logo-green.png')}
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

                {user ? (
                    <div className="w-3/12 flex justify-end">
                        <Dropdown user={user} />
                    </div>
                ) : (
                    <div className="w-3/12 flex justify-end">
                        <NavLink
                            to="/login"
                            className="p-4 px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-green-500 rounded hover:bg-green-400 focus:outline-none focus:ring focus:ring-green-300 focus:ring-opacity-50"
                        >
                            Log in <span aria-hidden="true">&rarr;</span>
                        </NavLink>
                    </div>
                )}
            </header>
        </div>
    );
};

export default Navbar;
