import { useForm } from 'react-hook-form';
import useAxiosPost from '../hooks/useAxiosPost';
import useAuthContext from '../hooks/useAuthContext';
import { useEffect, useState } from 'react';

const PasswordChange = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        reset,
    } = useForm({});
    const { response, loading, error, postToServer } = useAxiosPost(
        '/users/updatePassword',
        'patch'
    );
    const [success, setSuccess] = useState(false);
    const [failure, setFailure] = useState(false);

    const { login } = useAuthContext();

    const onSubmit = async (data) => {
        await postToServer(data);
    };

    // TODO: Alert user on update success or failure
    useEffect(() => {
        if (response) {
            login(response.data.doc);
            setSuccess(true);
            setFailure(false);
            reset();
        }
    }, [response, login, reset]);

    useEffect(() => {
        if (error) {
            setFailure(true);
            setSuccess(false);
        }
    }, [error]);

    return (
        <div className="py-12 shadow-gray-300 shadow-sm border-2 border-gray-100">
            <div className="container flex items-center justify-center px-6 mx-auto">
                <form
                    className="w-full max-w-md"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <h1 className="text-center mt-3 text-2xl font-semibold leading-none  tracking-tight text-gray-800 capitalize sm:text-3xl ">
                        Password Change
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
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                />
                            </svg>
                        </span>

                        <input
                            name="passwordCurrent"
                            type="password"
                            className="block w-full px-10 py-3 text-gray-700 bg-white border rounded-lg focus:border-green-400 focus:ring-green-300 focus:outline-none focus:ring focus:ring-opacity-40"
                            placeholder="Current Password"
                            required
                            {...register('passwordCurrent')}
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
                        {failure && error}
                    </p>
                    <p className="mt-3 text-sm text-green-500">
                        {success && 'Settings saved successfully.'}
                    </p>

                    <div className="mt-6">
                        <button
                            className="w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-green-500 rounded-lg hover:bg-green-400 focus:outline-none focus:ring focus:ring-green-300 focus:ring-opacity-50"
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : 'Save Password'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PasswordChange;
