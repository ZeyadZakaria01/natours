import resolveImageUrl from '../utils/resolveImageUrl';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useAxiosPost from '../hooks/useAxiosPost';
import useAuthContext from '../hooks/useAuthContext';

const Signup = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm({});
    const { response, loading, error, postToServer } =
        useAxiosPost('/users/signup');

    const onSubmit = async (data) => {
        const dataToServer = {
            ...data,
            photo: data.photo ? data.photo[0] : null,
        };

        await postToServer(dataToServer);
    };

    const { isAuthenticated, login } = useAuthContext();
    const { state } = useLocation();
    const navigate = useNavigate();
    const redirectTo = state?.from || '/';

    // Redirect to home if user is already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    // Save the user to local storage on successful signup
    useEffect(() => {
        if (response) {
            const { user } = response.data;
            login(user, redirectTo);
        }
    }, [response, login, redirectTo]);

    return (
        <div className="p-40 shadow-sm min-h-screen bg-gray-50">
            <div className="container flex items-center justify-center px-6 mx-auto">
                <form
                    className="w-full max-w-md"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <img
                        className="w-auto h-7 sm:h-8"
                        src={resolveImageUrl('logo-green-round.png')}
                        alt=""
                    />

                    <h1 className="mt-3 text-2xl font-semibold text-gray-800 capitalize sm:text-3xl ">
                        Sign Up
                    </h1>

                    <div className="relative flex items-center mt-8">
                        <span className="absolute">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-6 h-6 mx-3 text-gray-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                        </span>

                        <input
                            type="text"
                            className="block w-full py-3 text-gray-700 bg-white border rounded-lg px-11 focus:border-green-400  focus:ring-green-300 focus:outline-none focus:ring focus:ring-opacity-40"
                            placeholder="Username"
                            required
                            {...register('name')}
                        />
                    </div>

                    <label
                        htmlFor="dropzone-file"
                        className="flex items-center px-3 py-3 mx-auto mt-6 text-center bg-white border-2 border-dashed rounded-lg cursor-pointer"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-6 h-6 text-gray-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                            />
                        </svg>

                        <h2 className="mx-3 text-gray-400">
                            {watch('photo')?.length > 0 ? (
                                <span className="text-gray-700 text-sm">
                                    {watch('photo')[0].name}
                                </span>
                            ) : (
                                <span className="text-gray-400">
                                    Upload a photo
                                </span>
                            )}
                        </h2>

                        <input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            {...register('photo')}
                        />
                    </label>

                    <div className="relative flex items-center mt-6">
                        <span className="absolute">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-6 h-6 mx-3 text-gray-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                        </span>

                        <input
                            type="email"
                            className="block w-full py-3 text-gray-700 bg-white border rounded-lg px-11  focus:border-green-400 focus:ring-green-300 focus:outline-none focus:ring focus:ring-opacity-40"
                            placeholder="Email address"
                            required
                            {...register('email')}
                        />
                    </div>

                    <div className="relative flex items-center mt-4">
                        <span className="absolute">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-6 h-6 mx-3 text-gray-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                />
                            </svg>
                        </span>

                        <input
                            name="password"
                            type="password"
                            className="block w-full px-10 py-3 text-gray-700 bg-white border rounded-lg focus:border-green-400 focus:ring-green-300 focus:outline-none focus:ring focus:ring-opacity-40"
                            placeholder="Password"
                            required
                            {...register('password')}
                        />
                    </div>

                    <div className="relative flex items-center mt-4">
                        <span className="absolute">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-6 h-6 mx-3 text-gray-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                />
                            </svg>
                        </span>

                        <input
                            name="passwordConfirm"
                            type="password"
                            className="block w-full px-10 py-3 text-gray-700 bg-white border rounded-lg focus:border-green-400 focus:ring-green-300 focus:outline-none focus:ring focus:ring-opacity-40"
                            placeholder="Confirm Password"
                            required
                            {...register('passwordConfirm', {
                                validate: (val) => val === watch('password'),
                            })}
                        />
                    </div>

                    {errors.passwordConfirm && (
                        <p className="mt-3 text-sm text-red-500">
                            Passwords do not match.
                        </p>
                    )}

                    <p className="mt-3 text-sm text-red-500">
                        {!loading && error}
                    </p>

                    <div className="mt-6">
                        <button
                            className="w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-green-500 rounded-lg hover:bg-green-400 focus:outline-none focus:ring focus:ring-green-300 focus:ring-opacity-50"
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : 'Log in'}
                        </button>

                        <div className="mt-6 text-center ">
                            <NavLink
                                to="/login"
                                className="text-sm text-green-500 hover:underline"
                                state={{ from: redirectTo }}
                            >
                                Already have an account?
                            </NavLink>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
