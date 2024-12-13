import AccountSettings from '../components/AccountSettings';
import PasswordChange from '../components/PasswordChange';

const Me = () => {
    return (
        <div className="shadow-inner px-24 py-24 grid grid-cols-2 gap-12 mx-auto">
            <AccountSettings />
            <PasswordChange />
        </div>
    );
};

export default Me;
