import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, ChevronDown, LayoutDashboard, LogOut, Settings, PlusCircle, Search } from 'lucide-react'; // Added PlusCircle and Search
import useAuthStore from '../stores/authStore';
import { toast } from 'react-hot-toast';

function Navbar() {
    const {logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully!'); // Provide feedback on logout
        navigate('/login');
    };


    return (
        <header className="bg-black text-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold">SHE CAN FOUNDATION</h1>
                <button
                onClick={handleLogout}
                className="flex cursor-pointer items-center gap-2 bg-white text-red-600 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors"
                >
                <LogOut className="w-5 h-5" /> Logout
                </button>
            </div>
        </header>
    );
}

export default Navbar;