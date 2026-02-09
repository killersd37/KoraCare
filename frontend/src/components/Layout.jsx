import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUsers, FaHandHoldingHeart, FaChartBar, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="w-64 bg-gray-800 text-white min-h-screen p-4 flex flex-col">
            <h1 className="text-2xl font-bold mb-8">NGO Platform</h1>
            <nav className="flex-1">
                <ul className="space-y-2">
                    <li>
                        <Link to="/" className="flex items-center p-2 hover:bg-gray-700 rounded">
                            <FaChartBar className="mr-3" /> Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to="/beneficiaries" className="flex items-center p-2 hover:bg-gray-700 rounded">
                            <FaUsers className="mr-3" /> Beneficiaries
                        </Link>
                    </li>
                    <li>
                        <Link to="/aid" className="flex items-center p-2 hover:bg-gray-700 rounded">
                            <FaHandHoldingHeart className="mr-3" /> Aid Distribution
                        </Link>
                    </li>
                </ul>
            </nav>
            <div className="mt-auto">
                <div className="mb-4">
                    <p className="text-sm text-gray-400">Logged in as:</p>
                    <p className="font-semibold">{user?.username} ({user?.role})</p>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center w-full p-2 bg-red-600 hover:bg-red-700 rounded"
                >
                    <FaSignOutAlt className="mr-3" /> Logout
                </button>
            </div>
        </div>
    );
};

const Layout = () => {
    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 p-8 bg-gray-100 min-h-screen">
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
