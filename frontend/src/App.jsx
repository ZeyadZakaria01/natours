import MainLayout from './layouts/MainLayout';
import NotFound from './pages/NotFound';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Tours from './pages/Tours';
import Tour from './pages/Tour';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Me from './pages/Me';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <Router
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/tours" element={<Tours />} />
                    <Route path="/tours/:id" element={<Tour />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/me" element={<Me />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
