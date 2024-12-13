import { NavLink } from 'react-router-dom';
import { useClickAway } from '@uidotdev/usehooks';
import { useEffect, useState } from 'react';
import config from '../config';
import useAuthContext from '../hooks/useAuthContext';

const Dropdown = ({ user }) => {
    const [open, setOpen] = useState(false); // useState to manage dropdown toggle
    const [loggingOut, setLoggingOut] = useState(false); // useState to manage logout state

    const { logout } = useAuthContext();
    useEffect(() => {
        if (loggingOut) {
            logout();
        }
    }, [loggingOut, logout]);

    return (
        <div
            className="flex justify-end"
            ref={useClickAway(() => {
                setOpen(false);
            })}
        >
            <div className="flex justify-end items-center relative px-5">
                <div onClick={() => setOpen(!open)} className="relative">
                    <div className="flex justify-center items-center space-x-3 cursor-pointer">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-green-500">
                            <img
                                src={`${config.env.API_UPLOAD_ENDPOINT}/users/${
                                    user.photo
                                }?t=${new Date().getTime()}`}
                                alt="User Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div
                            className={`font-semibold text-lg relative border-b-2 py-2 transition duration-300 ${
                                open
                                    ? 'border-green-500 transform'
                                    : 'border-transparent'
                            }`}
                        >
                            <div className="cursor-pointer">{user.name}</div>{' '}
                        </div>
                    </div>
                </div>

                {/* Dropdown Menu */}
                {open && (
                    <div className="w-48 absolute top-full z-10 mt-2 px-5 py-2 bg-white rounded-lg shadow border">
                        <ul className="space-y-3">
                            <li className="font-medium">
                                <NavLink
                                    to="/me"
                                    className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-green-500"
                                >
                                    <div className="mr-3">
                                        <svg
                                            className="w-6 h-6 text-green-700"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                                            ></path>
                                        </svg>
                                    </div>
                                    Account
                                </NavLink>
                            </li>
                            <li className="font-medium">
                                <NavLink
                                    to="#"
                                    className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-green-500"
                                >
                                    <div className="mr-3">
                                        <svg
                                            className="w-6 h-6 text-green-700"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
                                            ></path>
                                        </svg>
                                    </div>
                                    My Bookings
                                </NavLink>
                            </li>
                            <li className="font-medium">
                                <NavLink
                                    to="#"
                                    className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-green-500"
                                >
                                    <div className="mr-3">
                                        <svg
                                            className="w-6 h-6 text-green-700"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                                            ></path>
                                        </svg>
                                    </div>
                                    My Reviews
                                </NavLink>
                            </li>
                            <hr className="border-gray-700" />
                            <li className="font-medium">
                                <NavLink
                                    onClick={() => {
                                        setLoggingOut(true);
                                    }}
                                    className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-red-600"
                                >
                                    <div className="mr-3 text-red-600">
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                            ></path>
                                        </svg>
                                    </div>
                                    Logout
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dropdown;
