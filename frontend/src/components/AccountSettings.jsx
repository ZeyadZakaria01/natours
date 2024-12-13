import { useForm } from 'react-hook-form';
import useAxiosPost from '../hooks/useAxiosPost';
import useAuthContext from '../hooks/useAuthContext';
import config from '../config';
import { useEffect, useState } from 'react';

const AccountSettings = () => {
    const { register, handleSubmit, watch } = useForm({});
    const { response, loading, error, postToServer } = useAxiosPost(
        '/users/updateMe',
        'patch'
    );
    const [success, setSuccess] = useState(false);
    const [failure, setFailure] = useState(false);

    const { user, login } = useAuthContext();

    const onSubmit = async (data) => {
        const dataToServer = new FormData();
        dataToServer.append('name', data.name);
        dataToServer.append('email', data.email);
        if (data.photo && data.photo.length > 0) {
            dataToServer.append('photo', data.photo[0]);
        }
        await postToServer(dataToServer);
    };

    // TODO: Alert user on update success or failure
    useEffect(() => {
        if (response) {
            login(response.data.doc);
            setSuccess(true);
            setFailure(false);
        }
    }, [response, login]);

    useEffect(() => {
        if (error) {
            setFailure(true);
            setSuccess(false);
        }
    }, [error]);

    return (
        <div className="py-12 shadow-gray-300 shadow-sm border-2 border-gray-100 ">
            <div className="container flex items-center justify-center px-6 mx-auto">
                <form
                    className="w-full max-w-md"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <h1 className="text-center mt-3 text-2xl font-semibold leading-none  tracking-tight text-gray-800 capitalize sm:text-3xl ">
                        Account Settings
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
                            defaultValue={user?.name}
                            required
                            {...register('name')}
                        />
                    </div>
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
                            defaultValue={user?.email}
                            required
                            {...register('email')}
                        />
                    </div>
                    <div className="relative flex items-center mt-8">
                        <div className="shrink-0">
                            <img
                                id="preview_img"
                                className="h-16 w-16 object-cover rounded-full"
                                src={
                                    watch('photo') && watch('photo').length > 0
                                        ? URL.createObjectURL(watch('photo')[0])
                                        : `${
                                              config.env.API_UPLOAD_ENDPOINT
                                          }/users/${
                                              user?.photo
                                          }?t=${new Date().getTime()}`
                                }
                                alt="Current profile photo"
                            />
                        </div>
                        <input
                            type="file"
                            className="block w-full text-sm px-3
                                text-slate-500  
                                file:mr-4 file:py-2 
                                file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold
                                file:bg-green-50 file:text-green-600 hover:file:bg-green-100"
                            {...register('photo')}
                        />
                    </div>

                    <p className="mt-3 text-sm text-red-500">
                        {failure && 'Something went wrong. Please try again.'}
                    </p>
                    <p className="mt-3 text-sm text-green-500">
                        {success && 'Settings saved successfully.'}
                    </p>

                    <div className="mt-6">
                        <button
                            className="w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-green-500 rounded-lg hover:bg-green-400 focus:outline-none focus:ring focus:ring-green-300 focus:ring-opacity-50"
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : 'Save Settings'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AccountSettings;
