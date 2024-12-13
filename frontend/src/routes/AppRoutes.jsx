import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import NotFound from '../pages/NotFound';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Home from '../pages/Home';
import Tours from '../pages/Tours';
import Tour from '../pages/Tour';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Me from '../pages/Me';
import PrivateRoutes from './PrivateRoutes';

const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/tours/:id" element={<Tour />} />
                <Route path="/tours" element={<Tours />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Private Routes */}
                <Route element={<PrivateRoutes />}>
                    <Route path="/me" element={<Me />} />
                </Route>

                {/* Not Found Routes */}
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
